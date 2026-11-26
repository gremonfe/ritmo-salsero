/**
 * RITMO SALSERO - SINCRONIZACIÓN EN TIEMPO REAL CON FIREBASE FIRESTORE
 * 
 * Permite que los cambios guardados desde el Panel de Administración (PC o celular)
 * se sincronicen en milisegundos en todos los teléfonos y computadoras del mundo,
 * sin necesidad de hacer "git push" ni reconstruir el sitio web.
 * 
 * Si no está configurado o el usuario está fuera de línea, el sitio web
 * opera automáticamente con la copia local (localStorage y site_config.json).
 */

(function (window) {
  // Configuración predeterminada de Firebase (obtenida de la consola de Firebase)
  // Puedes pegar tus credenciales aquí o directamente desde la pestaña "Nube (Firebase)" en admin.html
  var DEFAULT_FIREBASE_CONFIG = {
    apiKey: "AIzaSyCAyyX1mQuKdi4OCKvrKNdZkOQ7g-yIy34",
    authDomain: "ritmo-salsero.firebaseapp.com",
    projectId: "ritmo-salsero",
    storageBucket: "ritmo-salsero.firebasestorage.app",
    messagingSenderId: "433096711429",
    appId: "1:433096711429:web:5fad1a0fd7ee54fc286b6c"
  };

  var STORAGE_KEY_FIREBASE = "ritmo_firebase_config";
  var _db = null;
  var _auth = null;
  var _initAttempted = false;

  function getStoredFirebaseConfig() {
    if (isConfigValid(DEFAULT_FIREBASE_CONFIG)) {
      return DEFAULT_FIREBASE_CONFIG;
    }
    try {
      var raw = localStorage.getItem(STORAGE_KEY_FIREBASE);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.projectId && parsed.apiKey && parsed.projectId.trim() !== "") {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("[Ritmo Firebase] No se pudo leer configuración local:", e);
    }
    return DEFAULT_FIREBASE_CONFIG;
  }

  function isConfigValid(cfg) {
    if (!cfg) return false;
    var pid = (cfg.projectId || "").trim();
    var key = (cfg.apiKey || "").trim();
    if (!pid || !key) return false;
    if (pid.indexOf("TU_PROJECT_ID") !== -1 || key.indexOf("TU_API_KEY") !== -1) return false;
    return true;
  }

  function initFirestore() {
    if (_db) return _db;
    if (typeof firebase === "undefined" || !firebase.firestore) {
      // Firebase SDK aún no está cargado
      return null;
    }

    var cfg = getStoredFirebaseConfig();
    if (!isConfigValid(cfg)) {
      return null;
    }

    try {
      var app;
      if (!firebase.apps || firebase.apps.length === 0) {
        app = firebase.initializeApp(cfg);
      } else {
        app = firebase.app();
      }
      _db = firebase.firestore(app);
      window.firebaseDb = _db;
      return _db;
    } catch (err) {
      console.error("[Ritmo Firebase] Error al inicializar Firestore:", err);
      return null;
    }
  }

  function initAuth() {
    if (_auth) return _auth;
    if (typeof firebase === "undefined" || !firebase.auth) {
      return null;
    }

    var cfg = getStoredFirebaseConfig();
    if (!isConfigValid(cfg)) {
      return null;
    }

    try {
      var app;
      if (!firebase.apps || firebase.apps.length === 0) {
        app = firebase.initializeApp(cfg);
      } else {
        app = firebase.app();
      }
      _auth = firebase.auth(app);
      return _auth;
    } catch (err) {
      console.error("[Ritmo Firebase] Error al inicializar Auth:", err);
      return null;
    }
  }

  // Objeto global accesible en todo el sitio
  window.RitmoFirebase = {
    getAuth: function () {
      return initAuth();
    },
    signInWithEmail: async function (email, password) {
      var auth = initAuth();
      if (!auth) throw new Error("Firebase Auth no disponible en este dispositivo");
      return await auth.signInWithEmailAndPassword(email.trim(), password);
    },
    createUserWithEmail: async function (email, password) {
      var auth = initAuth();
      if (!auth) throw new Error("Firebase Auth no disponible en este dispositivo");
      return await auth.createUserWithEmailAndPassword(email.trim(), password);
    },
    signOutAuth: async function () {
      var auth = initAuth();
      if (auth) {
        return await auth.signOut();
      }
    },
    getCurrentUser: function () {
      var auth = initAuth();
      return auth ? auth.currentUser : null;
    },
    onAuthStateChanged: function (callback) {
      var auth = initAuth();
      if (!auth) return function () {};
      return auth.onAuthStateChanged(callback);
    },
    getConfig: function () {
      return getStoredFirebaseConfig();
    },

    isConfigured: function () {
      return isConfigValid(getStoredFirebaseConfig());
    },

    getDb: function () {
      return initFirestore();
    },

    saveCustomConfig: function (newConfig) {
      try {
        if (!newConfig || !newConfig.projectId || !newConfig.apiKey) {
          throw new Error("Debe proporcionar al menos projectId y apiKey.");
        }
        localStorage.setItem(STORAGE_KEY_FIREBASE, JSON.stringify(newConfig));
        _db = null; // Reiniciar instancia
        return initFirestore();
      } catch (e) {
        console.error("[Ritmo Firebase] Error guardando configuración:", e);
        throw e;
      }
    },

    clearCustomConfig: function () {
      try {
        localStorage.removeItem(STORAGE_KEY_FIREBASE);
        _db = null;
      } catch (e) {}
    },

    // Guardar configuración general del sitio en Firestore
    saveSiteConfigToCloud: async function (siteConfigData) {
      var db = initFirestore();
      if (!db) return false;
      try {
        var toSave = Object.assign({}, siteConfigData);
        toSave._updatedAt = Date.now();
        await db.collection("ritmo_salsero").doc("site_config").set(toSave, { merge: true });
        console.log("[Ritmo Firebase] site_config sincronizado con éxito en la nube.");
        return true;
      } catch (e) {
        console.error("[Ritmo Firebase] Fallo al sincronizar site_config:", e);
        return false;
      }
    },

    // Guardar horarios semanales en Firestore
    saveScheduleToCloud: async function (scheduleData) {
      var db = initFirestore();
      if (!db) return false;
      try {
        var toSave = Object.assign({}, scheduleData);
        toSave._updatedAt = Date.now();
        await db.collection("ritmo_salsero").doc("schedule").set(toSave, { merge: true });
        console.log("[Ritmo Firebase] schedule sincronizado con éxito en la nube.");
        return true;
      } catch (e) {
        console.error("[Ritmo Firebase] Fallo al sincronizar schedule:", e);
        return false;
      }
    },

    // Escuchar cambios en tiempo real de site_config (para index.html y admin.html)
    listenSiteConfig: function (callback) {
      var db = initFirestore();
      if (!db) return null;
      try {
        return db.collection("ritmo_salsero").doc("site_config").onSnapshot(function (docSnap) {
          if (docSnap && docSnap.exists) {
            var data = docSnap.data();
            if (data && typeof callback === "function") {
              callback(data);
            }
          }
        }, function (err) {
          console.warn("[Ritmo Firebase] Aviso en listener de site_config:", err.message);
        });
      } catch (e) {
        console.warn("[Ritmo Firebase] No se pudo crear listener de site_config:", e);
        return null;
      }
    },

    // Escuchar cambios en tiempo real de horarios
    listenSchedule: function (callback) {
      var db = initFirestore();
      if (!db) return null;
      try {
        return db.collection("ritmo_salsero").doc("schedule").onSnapshot(function (docSnap) {
          if (docSnap && docSnap.exists) {
            var data = docSnap.data();
            if (data && typeof callback === "function") {
              callback(data);
            }
          }
        }, function (err) {
          console.warn("[Ritmo Firebase] Aviso en listener de schedule:", err.message);
        });
      } catch (e) {
        console.warn("[Ritmo Firebase] No se pudo crear listener de schedule:", e);
        return null;
      }
    },

    // Cargar una vez desde Firestore (útil al iniciar admin.html en un dispositivo nuevo)
    fetchSiteConfigOnce: async function () {
      var db = initFirestore();
      if (!db) return null;
      try {
        var docSnap = await db.collection("ritmo_salsero").doc("site_config").get();
        if (docSnap.exists) {
          return docSnap.data();
        }
      } catch (e) {
        console.warn("[Ritmo Firebase] Error al descargar site_config:", e);
      }
      return null;
    },

    fetchScheduleOnce: async function () {
      var db = initFirestore();
      if (!db) return null;
      try {
        var docSnap = await db.collection("ritmo_salsero").doc("schedule").get();
        if (docSnap.exists) {
          return docSnap.data();
        }
      } catch (e) {
        console.warn("[Ritmo Firebase] Error al descargar schedule:", e);
      }
      return null;
    },

    // Enviar reseña de alumno (entra en estado 'pending', 1 por número de teléfono)
    submitReview: async function (reviewPayload) {
      var db = initFirestore();
      if (!db) throw new Error("Conexión con la nube no disponible. Intenta de nuevo.");
      var phoneId = String(reviewPayload.phone || "").replace(/\D/g, "");
      if (phoneId.length < 10 || phoneId.length > 15) {
        throw new Error("Ingresa un número de WhatsApp válido de 10 dígitos.");
      }
      var docData = {
        name: String(reviewPayload.name || "").trim(),
        role: String(reviewPayload.role || "").trim(),
        text: String(reviewPayload.text || "").trim(),
        stars: parseInt(reviewPayload.stars, 10) || 5,
        photo: String(reviewPayload.photo || ""),
        phone: phoneId,
        status: "pending",
        createdAt: Date.now()
      };
      await db.collection("review_submissions").doc(phoneId).set(docData);
      return true;
    },

    // Escuchar reseñas pendientes en tiempo real (solo admin autenticado)
    listenPendingReviews: function (callback) {
      var db = initFirestore();
      if (!db) return null;
      try {
        return db.collection("review_submissions")
          .where("status", "==", "pending")
          .onSnapshot(function (snap) {
            var items = [];
            snap.forEach(function (doc) {
              var d = doc.data() || {};
              d._id = doc.id;
              items.push(d);
            });
            items.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
            if (typeof callback === "function") callback(items);
          }, function (err) {
            console.warn("[Ritmo Firebase] Error en listener de reseñas pendientes:", err.message);
          });
      } catch (e) {
        console.warn("[Ritmo Firebase] No se pudo iniciar listener de reseñas:", e);
        return null;
      }
    },

    // Marcar reseña como aprobada en Firestore (solo admin autenticado)
    markReviewApproved: async function (phoneId) {
      var db = initFirestore();
      if (!db) throw new Error("Firestore no inicializado");
      await db.collection("review_submissions").doc(phoneId).update({
        status: "approved"
      });
      return true;
    },

    // Eliminar/rechazar reseña pendiente en Firestore (solo admin autenticado)
    deleteReviewSubmission: async function (phoneId) {
      var db = initFirestore();
      if (!db) throw new Error("Firestore no inicializado");
      await db.collection("review_submissions").doc(phoneId).delete();
      return true;
    }
  };

  // Intentar inicializar de inmediato si el SDK ya se encuentra en el navegador
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        initFirestore();
      });
    } else {
      initFirestore();
    }
  }
})(window);
