/**
 * RITMO SALSERO - ANALYTICS & TRAFFIC TRACKER
 * 
 * Rastreador de tráfico ligero, privado y sin cookies de terceros.
 * Registra visitas únicas (sesiones), páginas vistas, fuentes de tráfico (WhatsApp, Instagram, etc.),
 * tipo de dispositivo y conversiones clave (WhatsApp, Calendario, Chatbot, Pase Digital).
 */

(function (window) {
  var STORAGE_KEY_SESSION = "ritmo_session_tracked";
  var STORAGE_KEY_LOCAL_METRICS = "ritmo_local_metrics";
  var ANALYTICS_DOC_ID = "analytics";
  var COLLECTION_NAME = "ritmo_salsero";

  // Obtener fecha en formato YYYY-MM-DD según zona horaria local
  function getTodayKey() {
    var d = new Date();
    var year = d.getFullYear();
    var month = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return year + "_" + month + "_" + day;
  }

  // Detectar dispositivo
  function getDeviceType() {
    var ua = navigator.userAgent || "";
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
      return "mobile";
    }
    return "desktop";
  }

  // Detectar fuente de tráfico
  function getTrafficSource() {
    try {
      var urlParams = new URLSearchParams(window.location.search);
      var utmSource = urlParams.get("utm_source") || urlParams.get("ref") || urlParams.get("source");
      if (utmSource) {
        var clean = utmSource.toLowerCase().trim();
        if (clean.includes("wa") || clean.includes("whatsapp")) return "whatsapp";
        if (clean.includes("ig") || clean.includes("insta")) return "instagram";
        if (clean.includes("fb") || clean.includes("face")) return "facebook";
        if (clean.includes("tiktok")) return "tiktok";
        if (clean.includes("qr")) return "qr_code";
        return clean.replace(/[^a-z0-9_]/g, "").slice(0, 20) || "other";
      }

      var ref = document.referrer || "";
      if (!ref) return "direct";
      ref = ref.toLowerCase();
      if (ref.includes("whatsapp")) return "whatsapp";
      if (ref.includes("instagram.com")) return "instagram";
      if (ref.includes("facebook.com") || ref.includes("fb.me")) return "facebook";
      if (ref.includes("tiktok.com")) return "tiktok";
      if (ref.includes("google.com")) return "google";
      return "other";
    } catch (e) {
      return "direct";
    }
  }

  // Guardar en copia local de respaldo
  function recordLocalEvent(eventKey, incrementBy) {
    try {
      var count = incrementBy || 1;
      var raw = localStorage.getItem(STORAGE_KEY_LOCAL_METRICS);
      var data = raw ? JSON.parse(raw) : {};
      data[eventKey] = (data[eventKey] || 0) + count;
      data._lastLocalUpdate = Date.now();
      localStorage.setItem(STORAGE_KEY_LOCAL_METRICS, JSON.stringify(data));
    } catch (e) {}
  }

  // Enviar incremento a Firestore
  async function pushIncrementToFirestore(fieldUpdates) {
    try {
      if (!window.firebase || !window.firebase.firestore) return false;
      var db = window.firebaseDb || (window.RitmoFirebase && window.RitmoFirebase.getDb ? window.RitmoFirebase.getDb() : null);
      if (!db) return false;

      var updatePayload = {
        _updatedAt: Date.now()
      };

      for (var key in fieldUpdates) {
        if (fieldUpdates.hasOwnProperty(key)) {
          var val = fieldUpdates[key];
          if (typeof val === "number") {
            updatePayload[key] = window.firebase.firestore.FieldValue.increment(val);
          } else {
            updatePayload[key] = val;
          }
        }
      }

      await db.collection(COLLECTION_NAME).doc(ANALYTICS_DOC_ID).set(updatePayload, { merge: true });
      return true;
    } catch (err) {
      console.warn("[Ritmo Analytics] No se pudo sincronizar en Firestore:", err.message);
      return false;
    }
  }

  var RitmoAnalytics = {
    // Registrar visualización de página
    trackPageView: function () {
      var isNewSession = false;
      try {
        if (!sessionStorage.getItem(STORAGE_KEY_SESSION)) {
          isNewSession = true;
          sessionStorage.setItem(STORAGE_KEY_SESSION, "1");
        }
      } catch (e) {
        isNewSession = true;
      }

      var todayKey = getTodayKey();
      var device = getDeviceType();
      var source = getTrafficSource();

      var updates = {
        total_pageviews: 1
      };
      updates["views_" + todayKey] = 1;

      recordLocalEvent("total_pageviews", 1);
      recordLocalEvent("views_" + todayKey, 1);

      if (isNewSession) {
        updates.total_sessions = 1;
        updates["sessions_" + todayKey] = 1;
        updates["device_" + device] = 1;
        updates["source_" + source] = 1;

        recordLocalEvent("total_sessions", 1);
        recordLocalEvent("sessions_" + todayKey, 1);
        recordLocalEvent("device_" + device, 1);
        recordLocalEvent("source_" + source, 1);
      }

      // Intentar enviar de inmediato si Firebase ya está listo, o esperar brevemente
      if (window.firebaseDb || (window.firebase && window.firebase.firestore)) {
        pushIncrementToFirestore(updates);
      } else {
        setTimeout(function () {
          pushIncrementToFirestore(updates);
        }, 2500);
      }
    },

    // Registrar evento de conversión interactivo
    trackEvent: function (eventName) {
      if (!eventName) return;
      var cleanEvent = eventName.toLowerCase().replace(/[^a-z0-9_]/g, "_");
      var todayKey = getTodayKey();

      var updates = {};
      updates["event_" + cleanEvent] = 1;
      updates["event_" + cleanEvent + "_" + todayKey] = 1;

      recordLocalEvent("event_" + cleanEvent, 1);
      recordLocalEvent("event_" + cleanEvent + "_" + todayKey, 1);

      pushIncrementToFirestore(updates);
    },

    // Obtener métricas para el Panel de Administración (una sola vez o en tiempo real)
    fetchMetricsOnce: async function () {
      try {
        if (window.firebase && window.firebase.firestore) {
          var db = window.firebaseDb || (window.RitmoFirebase && window.RitmoFirebase.getDb ? window.RitmoFirebase.getDb() : null);
          if (db) {
            var docSnap = await db.collection(COLLECTION_NAME).doc(ANALYTICS_DOC_ID).get();
            if (docSnap && docSnap.exists) {
              return docSnap.data();
            }
          }
        }
      } catch (e) {
        console.warn("[Ritmo Analytics] Error al obtener datos de Firestore:", e);
      }

      // Respaldo de métricas locales
      try {
        var raw = localStorage.getItem(STORAGE_KEY_LOCAL_METRICS);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    // Escuchar métricas en tiempo real en admin.html
    listenMetrics: function (callback) {
      try {
        if (window.firebase && window.firebase.firestore) {
          var db = window.firebaseDb || (window.RitmoFirebase && window.RitmoFirebase.getDb ? window.RitmoFirebase.getDb() : null);
          if (db) {
            return db.collection(COLLECTION_NAME).doc(ANALYTICS_DOC_ID).onSnapshot(function (docSnap) {
              if (docSnap && docSnap.exists && typeof callback === "function") {
                callback(docSnap.data());
              }
            }, function (err) {
              console.warn("[Ritmo Analytics] Error en listener:", err.message);
            });
          }
        }
      } catch (e) {
        console.warn("[Ritmo Analytics] No se pudo inicializar listener:", e);
      }
      return null;
    }
  };

  window.RitmoAnalytics = RitmoAnalytics;

  // Autoejecutar rastreo de visita en cuanto cargue el DOM
  if (typeof document !== "undefined") {
    // Solo rastrear si no estamos dentro del panel de administración
    if (window.location.pathname.indexOf("admin") === -1) {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
          RitmoAnalytics.trackPageView();
        });
      } else {
        RitmoAnalytics.trackPageView();
      }
    }
  }
})(window);
