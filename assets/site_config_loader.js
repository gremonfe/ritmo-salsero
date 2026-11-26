/**
 * RITMO SALSERO - CARGADOR DINÁMICO DE CONFIGURACIÓN DEL SITIO
 * Lee la configuración guardada desde el Panel de Administración (localStorage)
 * y actualiza en tiempo real los textos, enlaces, WhatsApp, precios, redes sociales y avisos de index.html.
 */

const DEFAULT_SITE_CONFIG = {
  _updatedAt: 1792950941232,
  // Sección de Horarios, Ritmos y Estadísticas
  heroStatsEnabled: true,
  scheduleSectionEnabled: true,
  ritmosSectionEnabled: true,

  // Sección del Maestro Titular
  teacherSectionEnabled: true,
  teacherName: "Manuel Gonzales",
  teacherRole: "Director & Maestro Titular",
  teacherPhoto: "./assets/profesor_manuel_gonzales.webp",
  teacherSectionBadge: "👨‍🏫 Nuestro Maestro",
  teacherSectionTitle: "Aprende con Manuel Gonzales",
  teacherSectionSubtitle: "Paciencia garantizada, técnica clara y la mejor vibra para que disfrutes cada ritmo desde tu primera clase.",
  teacherBio: "Bailarín e instructor con más de 8 años de trayectoria formando bailarines sociales en el Valle de Teotihuacán. Su método pedagógico se distingue por su paciencia y calidez, logrando que cualquier persona aprenda sin pena, paso a paso y con total confianza.",
  teacherPoints: "Especialista en alumnos que inician desde cero\nSalsa Cubana y Rueda de Casino tradicional\nSalsa en Línea: Giros limpios, postura y fluidez\nCumbia tradicional, sonidera y cadencia social",
  teacherQuote: "El baile es para todos; solo necesitas dar el primer paso y dejar que la música te guíe.",

  // Sección de Experiencias Reales (Testimonios)
  testimonialsSectionEnabled: true,
  testimonialsBadge: "⭐ Experiencias Reales",
  testimonialsTitle: "Lo que dicen nuestros alumnos",
  testimonialsSubtitle: "Personas que empezaron desde cero en Teotihuacán y hoy disfrutan cada paso en la pista.",
  testimonials: [
    {
      name: "Sofía M.",
      role: "Alumna de Salsa Cubana • Principiante",
      text: "Llegué con cero experiencia y mucha pena porque creía que tenía dos pies izquierdos. En 3 semanas ya estaba bailando rueda de casino con soltura. El ambiente es súper amigable y no necesitas llevar pareja.",
      stars: 5,
      photo: ""
    },
    {
      name: "Carlos R.",
      role: "Alumno de Cumbia & Salsa • 6 meses activo",
      text: "Los profesores tienen una paciencia increíble para explicar los tiempos musicales y las vueltas. Te corrigen con respeto y calidez. Las clases son mi mejor terapia de desestrés después del trabajo.",
      stars: 5,
      photo: ""
    },
    {
      name: "Valeria & Miguel",
      role: "Pareja de Baile • Nivel Intermedio",
      text: "Venimos en pareja para aprender algo nuevo juntos y nos encantó la dinámica. Las clases son dinámicas, el salón en Casa de Cultura es amplio y la comunidad es muy unida. ¡100% recomendado!",
      stars: 5,
      photo: ""
    }
  ],

  // Sede, FAQ y Visibilidad
  venueSectionEnabled: true,
  faqSectionEnabled: true,
  faqTitle: "Preguntas Frecuentes",
  faqSubtitle: "Todo lo que necesitas saber antes de tu primera clase en Ritmo Salsero.",
  faqItems: [
    {
      question: "¿Necesito llevar pareja para poder tomar la clase?",
      answer: "<strong>¡No es necesario!</strong> Gran parte de nuestros alumnos llegan solos. Durante la clase realizamos rotación constante de parejas, lo que te permite aprender a guiar o seguir a diferentes personas, acelerando tu aprendizaje social."
    },
    {
      question: "Nunca he bailado en mi vida y no tengo ritmo, ¿puedo entrar?",
      answer: "<strong>¡Totalmente!</strong> Las clases de <em>Salsa Principiantes</em> (Martes y Viernes a las 7:00 PM) están diseñadas específicamente para personas desde cero absoluto. Te enseñamos a contar la música y soltar el cuerpo paso a paso con paciencia."
    },
    {
      question: "¿Qué ropa y calzado debo llevar?",
      answer: "Ropa cómoda y fresca (pants, jeans flexibles o ropa deportiva). En cuanto a calzado, tenis o zapatos con suela lisa que no se trabe en el piso de duela para cuidar tus rodillas al girar."
    },
    {
      question: "¿Qué días hay clase de Cumbia?",
      answer: "Nuestras clases de <strong>Cumbia Intermedio</strong> se imparten los <strong>Lunes y Viernes de 8:00 PM a 9:00 PM</strong>."
    }
  ],

  // Mochila del Alumno
  mochilaSectionEnabled: true,
  mochilaBadge: "Guía Práctica • Tu Primera Clase",
  mochilaTitle: "La Mochila del Alumno Salsero",
  mochilaItems: [
    {
      icon: "👟",
      title: "Calzado con suela lisa o tenis",
      desc: "Cuida tus rodillas y tobillos al girar sobre el piso de duela. Evita suelas muy adherentes."
    },
    {
      icon: "👕",
      title: "Ropa cómoda y fresca",
      desc: "Pants, leggings, jeans flexibles o playera ligera que te permitan moverte con soltura."
    },
    {
      icon: "💧",
      title: "Botella de agua personal",
      desc: "La hidratación es clave. ¡Las clases de salsa y cumbia son un excelente ejercicio aeróbico!"
    },
    {
      icon: "🧖",
      title: "Toallita quita-sudor con ritmo",
      desc: "Porque entre tantas vueltas y sabor vas a sudar la camiseta. Te mantendrá fresco para brillar en la siguiente pieza."
    },
    {
      icon: "🎟️",
      title: "Tu pase o registro de asistencia",
      desc: "Para confirmar tu lugar y registrar tu entrada directamente en la recepción de Casa de Cultura Neteotiloyan al llegar."
    }
  ],

  // 1. Identidad & Logotipo
  brandName: "RITMO SALSERO",
  brandTagline: "Escuela de Salsa & Cumbia • San Martín de las Pirámides",
  venueName: "Casa de Cultura Neteotiloyan",
  venueQuote: "Son los mejores",
  copyrightYear: "2026",
  activeLogoKey: "opcion4", // Por defecto: Opción 4: Sol (Oro)

  // 2. Banner de Avisos & Inscripciones
  bannerEnabled: true,
  bannerType: "info", // "info" (dorado) | "urgent" (rojo/suspensión) | "special" (verde/taller)
  freeSampleClassEnabled: false,
  bannerTextWithSample: "🎉 ¡Inscripciones abiertas este mes! Consulta horarios e inscríbete por WhatsApp.",
  bannerTextWithoutSample: "🎉 ¡Inscripciones abiertas este mes! Consulta horarios e inscríbete por WhatsApp.",
  bannerText: "🎉 ¡Inscripciones abiertas este mes! Consulta horarios e inscríbete por WhatsApp.",
  bannerBtnText: "¡Pedir Informes!",
  bannerBtnUrl: "#horarios",

  // 3. Hero Principal
  heroBadge: "🔥 Clases Abiertas para Principiantes y Todos los Niveles",
  heroTitleLine1: "Aprende a Bailar",
  heroTitleLine2: "Salsa & Cumbia",
  heroSubtitle: "Aprende Salsa y Cumbia en Casa de Cultura de San Martín de las Pirámides. Clases prácticas con técnica, soltura y confianza. ¡No necesitas pareja ni experiencia previa!",
  heroCtaText: "WhatsApp Oficial",
  heroSecondaryCtaText: "Ver Horarios Semanales",
  heroStatStudents: "350+",
  heroStatStudentsLabel: "Alumnos formados",
  heroStatYears: "8+",
  heroStatYearsLabel: "Años de experiencia",
  heroStatStyles: "3",
  heroStatStylesLabel: "Ritmos principales",

  // 4. Horarios Badge
  scheduleBadge: "", // Dejar vacío para no mostrar leyenda o personalizarla desde el admin

  // 5. Precios & Planes
  pricingSectionEnabled: true,
  pricingSubtitle: "Elige el plan que mejor se adapte a tu ritmo de vida y metas de baile.",
  plan1: {
    name: "Clase Individual",
    price: "$80",
    period: "/ clase",
    desc: "Ideal para probar o asistir ocasionalmente",
    features: ["Acceso a 1 sesión de 60 min", "Elige Salsa o Cumbia", "Inscripción en Casa de Cultura"]
  },
  plan2: {
    name: "Plan Mensual (1 Ritmo)",
    price: "$450",
    period: "/ mes",
    badge: "★ Más Popular",
    desc: "2 clases por semana (8 clases al mes)",
    features: ["8 clases al mes (2 semanales)", "Corrección de postura personalizada", "Descuento especial si vienes en pareja", "Acceso a prácticas sociales"]
  },
  plan3: {
    name: "Full Pass Total",
    price: "$750",
    period: "/ mes",
    badge: "Experiencia Completa",
    desc: "Salsa + Cumbia (Hasta 4 clases por semana)",
    features: ["Hasta 16 clases al mes", "Salsa y Cumbia sin límites", "Mayor avance y destreza en pista"]
  },

  // 6. Contacto, WhatsApp & Redes Sociales
  whatsappType: "direct", // "direct" | "group"
  whatsappGroupUrl: "",
  whatsappNumber: "525512345678",
  whatsappDisplay: "55 1234 5678",
  whatsappMessage: "¡Hola! Me gustaría pedir informes sobre las clases de baile en Ritmo Salsero (horarios y clase muestra).",
  // Chatbot Asistente Pre-WhatsApp
  chatbotEnabled: true,
  chatbotWelcome: "¡Hola! 👋 Te damos la bienvenida a Ritmo Salsero. Soy tu asistente virtual. ¿En qué te puedo orientar hoy?",
  digitalPassEnabled: false,
  phoneDisplay: "55 1234 5678",
  addressFull: "Casa de Cultura Neteotiloyan, Av. 16 de Septiembre s/n, Centro, San Martín de las Pirámides, Edo. Méx.",
  mapsUrl: "https://maps.google.com/?q=Casa+de+Cultura+Neteotiloyan+San+Martin+de+las+Piramides",
  instagramUrl: "https://instagram.com",
  facebookUrl: "https://facebook.com",
  tiktokUrl: "https://tiktok.com",
  youtubeUrl: "",

  // 7. Botón Llamar a la Escuela (Instalaciones Oficiales)
  callBtnText: "📞 Llamar a la Escuela",
  callBtnPhone: "",
  callBtnEnabled: false,

  // 8. Sección de Videos Sociales (Facebook, Instagram, TikTok, YouTube)
  videoSectionEnabled: true,
  videoSectionBadge: "🎬 Pasión en la Pista",
  videoSectionTitle: "Nuestras Clases en Acción",
  videoSectionSubtitle: "El ambiente, energía y progreso de nuestros alumnos en Casa de Cultura.",
  video1Type: "facebook",
  video1Enabled: true,
  video1Title: "Cumbia y Cadencia Sonidera",
  video1Desc: "Aprende el paso básico, cadencia y vueltas clásicas con alegría.",
  video1Url: "https://www.facebook.com/reel/783802687558063/",
  video2Type: "facebook",
  video2Enabled: true,
  video2Title: "Salsa Cubana - Vueltas y Figuras",
  video2Desc: "Práctica de técnica y coordinación de vueltas en Casa de Cultura.",
  video2Url: "https://www.facebook.com/reel/3895288920775495/",
  video3Type: "facebook",
  video3Enabled: true,
  video3Title: "Ambiente Social y Convivencia",
  video3Desc: "Nuestra comunidad bailando y disfrutando cada semana en Casa de Cultura.",
  video3Url: "https://www.facebook.com/reel/885043197238912/",
  video4Type: "instagram",
  video4Enabled: false,
  video4Title: "Coreografía y Pasos Libres",
  video4Desc: "Secuencias avanzadas para lucir en cualquier evento o fiesta.",
  video4Url: "",

  // 9. Nuestros Ritmos y Niveles de Baile
  ritmosBadge: "💃 Metodología y Pasión",
  ritmosTitle: "Nuestros Ritmos y Niveles de Baile",
  ritmosSubtitle: "Clases con metodología clara para bailar con soltura y confianza en cualquier evento social.",

  ritmo1Icon: "🌱",
  ritmo1Tag: "Mar y Vie • 7 PM",
  ritmo1Title: "Salsa Nivel Básico",
  ritmo1Subtitle: "¡Aprende desde cero!",
  ritmo1Desc: "Dominarás el tiempo musical (1-2-3, 5-6-7), postura, giros básicos y soltura corporal. Cero estrés y sin necesidad de llevar pareja.",
  ritmo1Points: "Paso básico, lateral y cruzado\nEscucha rítmica y tiempo musical\nGiros sencillos individuales y en pareja",

  ritmo2Icon: "⚡",
  ritmo2Tag: "Lun y Jue • 7 PM",
  ritmo2Title: "Salsa Nivel Intermedio",
  ritmo2Subtitle: "Figuras y Dinamismo",
  ritmo2Desc: "Aumenta tu repertorio de figuras en pista social, giros dobles, cross body lead, cambio de manos y conexión en pareja.",
  ritmo2Points: "Enchufe, vacila y combinaciones fluidas\nTécnica de conducción y seguimiento\nShines y estilo de brazos",

  ritmo3Icon: "🔥",
  ritmo3Tag: "Mar y Jue • 8 PM",
  ritmo3Title: "Salsa Nivel Avanzado",
  ritmo3Subtitle: "Velocidad, Shines y Estilo",
  ritmo3Desc: "Técnica de alto nivel para bailar con precisión a velocidades rápidas, giros múltiples limpios y expresión escénica.",
  ritmo3Points: "Figuras complejas y sincronización fina\nGiros múltiples y equilibrio\nEstilo personal y presencia en pista",

  ritmo4Icon: "🥁",
  ritmo4Tag: "Lun y Vie • 8 PM",
  ritmo4Title: "Cumbia • Todos los Niveles",
  ritmo4Subtitle: "Sabor, Cadencia y Vueltas",
  ritmo4Desc: "Aprende la cadencia latina, estilo sonidero y figuras tradicionales para disfrutar en cualquier fiesta o evento social.",
  ritmo4Points: "Vueltas continuas y cambios de frente\nCadencia y movimiento de cadera\nFiguras de nudo y juego de brazos"
};

const SITE_CONFIG_STORAGE_KEY = "ritmo_salsero_site_config";

/**
 * Sanitiza cadenas de texto para prevenir inyecciones XSS en el DOM
 */
function sanitizeHtml(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/\bon\w+\s*=\s*["'][^"']*["']/gi, "")
    .replace(/\bon\w+\s*=\s*[^>\s]+/gi, "")
    .replace(/javascript:/gi, "");
}

const LOGO_VARIANTS_MAP = {
  'opcion4': { img: './assets/logo_opcion_4_transparente.png', label: 'Opción 4: Sol (Oro Imperial)' },
  'opcion4D': { img: './assets/logo_opcion_4D_transparente.png', label: 'Opción 4D: Cempasúchil & Oro' },
  'opcion4E': { img: './assets/logo_opcion_4E_transparente.png', label: 'Opción 4E: Azul Cobalto & Plata' },
  'opcion4F': { img: './assets/logo_opcion_4F_transparente.png', label: 'Opción 4F: Atardecer Sunset' },
  'opcion4G': { img: './assets/logo_opcion_4G_transparente.png', label: 'Opción 4G: Borgoña & Oro Rosa' },
  'opcion4A': { img: './assets/logo_opcion_4A_transparente.png', label: 'Opción 4A: Esmeralda Tropical' },
  'opcion4B': { img: './assets/logo_opcion_4B_transparente.png', label: 'Opción 4B: Turquesa Prehispánico' },
  'opcion4C': { img: './assets/logo_opcion_4C_transparente.png', label: 'Opción 4C: Neón Magenta' }
};

/**
 * Obtiene la configuración actual del sitio
 */
function getSiteConfig() {
  try {
    const raw = localStorage.getItem(SITE_CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed._updatedAt) {
        parsed._updatedAt = Date.now();
        try { localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(parsed)); } catch(e) {}
      }
      // Auto-migración si contenía el texto antiguo o títulos no deseados
      if (!parsed.heroTitleLine1 || parsed.heroTitleLine1.includes("Siente el fuego")) {
        parsed.heroTitleLine1 = "Aprende a Bailar";
        parsed.heroTitleLine2 = "Salsa & Cumbia";
      }
      if (typeof parsed.bannerEnabled !== "undefined") {
        parsed.bannerEnabled = (parsed.bannerEnabled === true || parsed.bannerEnabled === "true" || (parsed.bannerEnabled !== false && parsed.bannerEnabled !== "false" && parsed.bannerEnabled !== 0));
      }
      if (typeof parsed.freeSampleClassEnabled !== "boolean") {
        parsed.freeSampleClassEnabled = parsed.bannerText ? (parsed.bannerText.includes("GRATIS") || parsed.bannerText.includes("muestra")) : true;
      }
      if (!parsed.bannerTextWithSample) {
        parsed.bannerTextWithSample = "🎉 ¡Inscripciones abiertas este mes! Primera clase muestra GRATIS al registrarte por WhatsApp.";
      }
      if (!parsed.bannerTextWithoutSample) {
        parsed.bannerTextWithoutSample = "🎉 ¡Inscripciones abiertas este mes! Consulta horarios e inscríbete por WhatsApp.";
      }
      const res = Object.assign({}, DEFAULT_SITE_CONFIG, parsed);
      window.SITE_CONFIG = res;
      return res;
    }
  } catch (e) {
    console.warn("No se pudo leer ritmo_salsero_site_config de localStorage:", e);
  }
  const res = Object.assign({}, DEFAULT_SITE_CONFIG);
  window.SITE_CONFIG = res;
  return res;
}

/**
 * Guarda la configuración en localStorage y la aplica en tiempo real
 */
function saveSiteConfig(newConfig) {
  try {
    newConfig._updatedAt = Date.now();
    localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(newConfig));
    window.SITE_CONFIG = newConfig;
    applySiteConfigToDOM(newConfig);

    // Sincronización automática con la Nube (Firebase Firestore)
    if (typeof window !== "undefined" && window.RitmoFirebase && window.RitmoFirebase.isConfigured()) {
      window.RitmoFirebase.saveSiteConfigToCloud(newConfig);
    }

    return true;
  } catch (e) {
    console.error("Error al guardar site config:", e);
    return false;
  }
}

/**
 * Aplica la configuración en tiempo real a los elementos del DOM de index.html
 */
function applySiteConfigToDOM(config = null) {
  const cfg = config || getSiteConfig();
  window.SITE_CONFIG = cfg;

  // 1. Banner de Anuncios & Promoción de Clase Muestra
  const banner = document.getElementById("promo-banner");
  const bannerText = document.getElementById("promo-banner-text");
  const bannerBtn = document.getElementById("promo-banner-btn");

  const isBannerEnabled = (cfg.bannerEnabled === true || cfg.bannerEnabled === "true" || (cfg.bannerEnabled !== false && cfg.bannerEnabled !== "false" && cfg.bannerEnabled !== 0));
  const hasFreeSample = (cfg.freeSampleClassEnabled === true || cfg.freeSampleClassEnabled === "true" || (cfg.freeSampleClassEnabled !== false && cfg.freeSampleClassEnabled !== "false" && cfg.freeSampleClassEnabled !== 0));

  if (banner) {
    if (isBannerEnabled) {
      banner.classList.remove("hidden");
      banner.style.removeProperty("display");
      banner.style.display = "";

      let activeBannerText = "";
      if (hasFreeSample) {
        activeBannerText = cfg.bannerTextWithSample || cfg.bannerText || "🎉 ¡Inscripciones abiertas este mes! Primera clase muestra GRATIS al registrarte por WhatsApp.";
      } else {
        activeBannerText = cfg.bannerTextWithoutSample || "🎉 ¡Inscripciones abiertas este mes! Consulta horarios e inscríbete por WhatsApp.";
      }

      if (bannerText) bannerText.innerHTML = sanitizeHtml(activeBannerText);
      if (bannerBtn) {
        bannerBtn.textContent = cfg.bannerBtnText || (hasFreeSample ? "¡Apartar Clase Muestra!" : "¡Pedir Informes!");
        bannerBtn.href = cfg.bannerBtnUrl || "#horarios";
      }

      // Estilo visual del banner según tipo (Normal, Urgente, Especial)
      const bType = cfg.bannerType || "info";
      banner.classList.remove("bg-rose-950/95", "border-rose-500/50", "text-rose-100", "bg-emerald-950/95", "border-emerald-500/50", "text-emerald-100");
      if (bType === "urgent") {
        banner.classList.add("bg-rose-950/95", "border-rose-500/50", "text-rose-100");
      } else if (bType === "special") {
        banner.classList.add("bg-emerald-950/95", "border-emerald-500/50", "text-emerald-100");
      }
    } else {
      banner.classList.add("hidden");
      banner.style.setProperty("display", "none", "important");
    }
  }

  // Actualizar botones y textos relacionados con Clase Muestra en la web
  const navSampleBtnText = document.getElementById("nav-sample-class-btn-text");
  if (navSampleBtnText) {
    navSampleBtnText.textContent = hasFreeSample ? "Clase Muestra" : "Pedir Informes";
  }

  const mobileSampleBtnText = document.getElementById("mobile-sample-class-btn-text");
  if (mobileSampleBtnText) {
    mobileSampleBtnText.textContent = hasFreeSample ? "¡Apartar Clase Muestra!" : "¡Solicitar Informes!";
  }

  const bookingModalTitle = document.getElementById("booking-modal-title");
  if (bookingModalTitle) {
    bookingModalTitle.textContent = hasFreeSample ? "¡Aparta tu Clase Muestra!" : "¡Solicita Informes e Inscríbete!";
  }

  const bookingModalSubtitle = document.getElementById("booking-modal-subtitle");
  if (bookingModalSubtitle) {
    bookingModalSubtitle.textContent = hasFreeSample ? "Primera clase muestra sin costo al registrarte por WhatsApp." : "Inscripción accesible en Casa de Cultura. Consulta horarios y disponibilidad.";
  }

  const p1SampleBadge = document.getElementById("pricing-p1-sample-badge");
  if (p1SampleBadge) {
    p1SampleBadge.textContent = hasFreeSample ? "¡Clase muestra sin compromiso!" : "¡Prueba una clase sin compromiso!";
  }

  // 2. Hero Principal
  const heroBadge = document.getElementById("hero-badge-text");
  if (heroBadge) heroBadge.textContent = cfg.heroBadge;

  const heroTitle = document.getElementById("hero-title-text");
  if (heroTitle) {
    const l1 = (cfg.heroTitleLine1 && !cfg.heroTitleLine1.includes("Siente el fuego")) ? cfg.heroTitleLine1 : "Aprende a Bailar";
    const l2 = (cfg.heroTitleLine2 && !cfg.heroTitleLine2.includes("las Pirámides")) ? cfg.heroTitleLine2 : "Salsa & Cumbia";
    heroTitle.innerHTML = `${l1} <span class="gold-gradient-text">${l2}</span>`;
  }

  const heroSubtitle = document.getElementById("hero-subtitle-text");
  if (heroSubtitle) heroSubtitle.textContent = cfg.heroSubtitle;

  const heroCtaBtn = document.getElementById("hero-cta-btn");
  if (heroCtaBtn) {
    const spanText = heroCtaBtn.querySelector("span:not(.icon)");
    if (spanText) spanText.textContent = cfg.heroCtaText;
  }

  const heroSecBtn = document.getElementById("hero-secondary-cta-btn");
  if (heroSecBtn) {
    const spanText = heroSecBtn.querySelector("span:not(.icon)");
    if (spanText) spanText.textContent = cfg.heroSecondaryCtaText;
    else heroSecBtn.textContent = cfg.heroSecondaryCtaText;
  }

  // Estadísticas Hero
  const statStudents = document.getElementById("hero-stat-students");
  if (statStudents) statStudents.textContent = cfg.heroStatStudents;
  const statStudentsLabel = document.getElementById("hero-stat-students-label");
  if (statStudentsLabel) statStudentsLabel.textContent = cfg.heroStatStudentsLabel;

  const statYears = document.getElementById("hero-stat-years");
  if (statYears) statYears.textContent = cfg.heroStatYears;
  const statYearsLabel = document.getElementById("hero-stat-years-label");
  if (statYearsLabel) statYearsLabel.textContent = cfg.heroStatYearsLabel;

  const statStyles = document.getElementById("hero-stat-styles");
  if (statStyles) statStyles.textContent = cfg.heroStatStyles;
  const statStylesLabel = document.getElementById("hero-stat-styles-label");
  if (statStylesLabel) statStylesLabel.textContent = cfg.heroStatStylesLabel;

  // 2b. Interruptor de Barra de Estadísticas Hero
  const heroStatsSection = document.getElementById("hero-stats-container");
  if (heroStatsSection) {
    if (cfg.heroStatsEnabled !== false) {
      heroStatsSection.classList.remove("hidden");
      heroStatsSection.style.display = "";
    } else {
      heroStatsSection.classList.add("hidden");
      heroStatsSection.style.display = "none";
    }
  }

  // 3a. Interruptor Sección Horarios Semanales
  const schedSection = document.getElementById("horarios");
  const isSchedEnabled = (cfg.scheduleSectionEnabled !== false);
  if (schedSection) {
    if (isSchedEnabled) {
      schedSection.classList.remove("hidden");
      schedSection.style.display = "";
    } else {
      schedSection.classList.add("hidden");
      schedSection.style.display = "none";
    }
  }
  document.querySelectorAll(".nav-link-horarios").forEach(el => {
    el.style.display = isSchedEnabled ? "" : "none";
  });

  // 3b. Interruptor Sección Ritmos y Niveles
  const ritmosSection = document.getElementById("ritmos");
  const isRitmosEnabled = (cfg.ritmosSectionEnabled !== false);
  if (ritmosSection) {
    if (isRitmosEnabled) {
      ritmosSection.classList.remove("hidden");
      ritmosSection.style.display = "";
    } else {
      ritmosSection.classList.add("hidden");
      ritmosSection.style.display = "none";
    }
  }
  document.querySelectorAll(".nav-link-ritmos").forEach(el => {
    el.style.display = isRitmosEnabled ? "" : "none";
  });

  // 3. Insignia / Badge de Horarios
  const schedBadgeContainer = document.getElementById("schedule-badge-container");
  const schedBadgeText = document.getElementById("schedule-badge-text");
  if (schedBadgeContainer) {
    if (cfg.scheduleBadge && cfg.scheduleBadge.trim()) {
      schedBadgeContainer.classList.remove("hidden");
      if (schedBadgeText) schedBadgeText.textContent = cfg.scheduleBadge;
    } else {
      schedBadgeContainer.classList.add("hidden");
    }
  }

  // 4. WhatsApp Links dinámicos (Chat Directo o Grupo de Informes)
  const isGroup = (cfg.whatsappType === "group" && cfg.whatsappGroupUrl && cfg.whatsappGroupUrl.trim().length > 0);
  let waUrl;
  if (isGroup) {
    let groupUrl = cfg.whatsappGroupUrl.trim();
    if (!/^https?:\/\//i.test(groupUrl)) {
      groupUrl = "https://" + groupUrl;
    }
    waUrl = groupUrl;
  } else {
    const cleanPhone = (cfg.whatsappNumber || "525512345678").replace(/[^0-9]/g, "");
    const encodedMsg = encodeURIComponent(cfg.whatsappMessage || "¡Hola! Me gustaría pedir informes de clases.");
    waUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
  }

  // Actualizar todos los enlaces con clase dynamic-wa-link
  document.querySelectorAll(".dynamic-wa-link").forEach(link => {
    link.href = waUrl;
    if (isGroup) {
      link.setAttribute("title", "Unirme al Grupo de Informes de WhatsApp");
    }
  });

  const floatingWaBtn = document.getElementById("floating-wa-btn");
  if (floatingWaBtn) {
    floatingWaBtn.href = waUrl;
    if (isGroup) {
      floatingWaBtn.setAttribute("aria-label", "Unirme al Grupo de WhatsApp");
      floatingWaBtn.setAttribute("title", "Unirme al Grupo de Informes en WhatsApp");
    }
  }

  const floatingWaTooltip = document.getElementById("floating-wa-tooltip");
  if (floatingWaTooltip) {
    floatingWaTooltip.textContent = isGroup ? "¡Únete al Grupo de WhatsApp!" : "¡Escríbenos por WhatsApp!";
  }

  const heroCtaText = document.getElementById("hero-cta-text");
  if (heroCtaText) {
    heroCtaText.textContent = isGroup ? "Grupo de Informes WhatsApp" : "WhatsApp Oficial";
  }

  const waDisplayEl = document.getElementById("contact-whatsapp-display");
  if (waDisplayEl) waDisplayEl.textContent = cfg.whatsappDisplay;

  // 5. Redes Sociales Dinámicas (Mostrar si están configuradas, ocultar si están vacías)
  const syncSocialLink = (selector, url) => {
    const isDefined = (typeof url === "string" && url.trim().length > 0 && url.trim() !== "https://" && url.trim() !== "http://");
    document.querySelectorAll(selector).forEach(el => {
      if (isDefined) {
        el.href = url.trim();
        el.classList.remove("hidden");
        el.style.display = "";
      } else {
        el.classList.add("hidden");
        el.style.display = "none";
      }
    });
    return isDefined;
  };

  const hasFb = syncSocialLink(".dynamic-social-facebook", cfg.facebookUrl);
  const hasIg = syncSocialLink(".dynamic-social-instagram", cfg.instagramUrl);
  const hasTt = syncSocialLink(".dynamic-social-tiktok", cfg.tiktokUrl);
  const hasYt = syncSocialLink(".dynamic-social-youtube", cfg.youtubeUrl);

  const heroSocialBar = document.getElementById("hero-social-bar");
  if (heroSocialBar) {
    heroSocialBar.style.display = (hasFb || hasIg || hasTt || hasYt) ? "flex" : "none";
  }

  // 6. Contacto, Sede y Dirección
  const addressEl = document.getElementById("contact-address-full");
  const addressRow = document.getElementById("venue-address-row");
  const addressText = (cfg.addressFull || "").trim();
  const hasAddress = Boolean(addressText.length > 0);
  if (addressEl) {
    addressEl.textContent = addressText;
  }
  if (addressRow) {
    if (hasAddress) {
      addressRow.classList.remove("hidden");
      addressRow.style.display = "";
    } else {
      addressRow.classList.add("hidden");
      addressRow.style.display = "none";
    }
  }

  const mapsBtn = document.getElementById("contact-maps-link");
  const mapsUrl = (cfg.mapsUrl || "").trim();
  const hasMaps = Boolean(mapsUrl.length > 0 && mapsUrl !== "https://" && mapsUrl !== "http://");
  if (mapsBtn) {
    if (hasMaps) {
      mapsBtn.href = mapsUrl;
      mapsBtn.classList.remove("hidden");
      mapsBtn.style.display = "";
    } else {
      mapsBtn.classList.add("hidden");
      mapsBtn.style.display = "none";
    }
  }

  const venueHeaderTitle = document.getElementById("venue-header-title");
  if (venueHeaderTitle && cfg.venueName) {
    venueHeaderTitle.textContent = cfg.venueName;
  }

  const venueNameTitle = document.getElementById("venue-name-title");
  if (venueNameTitle && cfg.venueName) {
    venueNameTitle.textContent = cfg.venueName;
  }

  const venueQuoteText = document.getElementById("venue-quote-text");
  if (venueQuoteText && cfg.venueQuote) {
    venueQuoteText.textContent = `"${cfg.venueQuote}"`;
  }

  const schedVenueName = document.getElementById("schedule-venue-name");
  if (schedVenueName && cfg.venueName) {
    schedVenueName.textContent = `Sede de Impartición: ${cfg.venueName}`;
  }

  const schedVenueDesc = document.getElementById("schedule-venue-desc");
  if (schedVenueDesc && cfg.addressFull) {
    schedVenueDesc.textContent = `${cfg.addressFull} • Salón con duela y espejos profesionales`;
  }

  // 7. Logotipo Activo (Por defecto: Opción 4: Sol Oro)
  const activeLogo = LOGO_VARIANTS_MAP[cfg.activeLogoKey || "opcion4"] || LOGO_VARIANTS_MAP["opcion4"];
  const navLogo = document.getElementById("nav-logo");
  const heroLogo = document.getElementById("hero-logo");
  const footerLogo = document.getElementById("footer-logo");
  const heroLabel = document.getElementById("hero-logo-label");

  if (navLogo && activeLogo) {
    navLogo.src = activeLogo.img;
    const parentPic = navLogo.closest("picture");
    if (parentPic) {
      const srcEl = parentPic.querySelector("source");
      if (srcEl) {
        srcEl.srcset = activeLogo.img.endsWith("logo_opcion_4_transparente.png")
          ? "./assets/logo_opcion_4_transparente.webp"
          : activeLogo.img;
      }
    }
  }
  if (heroLogo && activeLogo) heroLogo.src = activeLogo.img;
  if (footerLogo && activeLogo) {
    footerLogo.src = activeLogo.img;
    const parentPic = footerLogo.closest("picture");
    if (parentPic) {
      const srcEl = parentPic.querySelector("source");
      if (srcEl) {
        srcEl.srcset = activeLogo.img.endsWith("logo_opcion_4_transparente.png")
          ? "./assets/logo_opcion_4_transparente.webp"
          : activeLogo.img;
      }
    }
  }
  if (heroLabel && activeLogo) heroLabel.textContent = activeLogo.label;

  // 8. Precios & Planes (Habilitar / Deshabilitar sección completa y actualizar contenido)
  const pricingSection = document.getElementById("promociones") || document.getElementById("planes");
  const isPricingEnabled = (cfg.pricingSectionEnabled !== false);

  if (pricingSection) {
    if (isPricingEnabled) {
      pricingSection.classList.remove("hidden");
      pricingSection.style.display = "";
    } else {
      pricingSection.classList.add("hidden");
      pricingSection.style.display = "none";
    }
  }

  // Ocultar / mostrar enlaces del menú de navegación a planes
  document.querySelectorAll(".nav-link-planes").forEach(link => {
    if (isPricingEnabled) {
      link.classList.remove("hidden");
      link.style.display = "";
    } else {
      link.classList.add("hidden");
      link.style.display = "none";
    }
  });

  const pricingSubEl = document.getElementById("pricing-section-subtitle");
  if (pricingSubEl && cfg.pricingSubtitle) {
    pricingSubEl.textContent = cfg.pricingSubtitle;
  }

  // Plan 1
  if (cfg.plan1) {
    const p1Name = document.getElementById("pricing-p1-name");
    if (p1Name && cfg.plan1.name) p1Name.textContent = cfg.plan1.name;
    const p1Price = document.getElementById("pricing-p1-price");
    if (p1Price && cfg.plan1.price) p1Price.textContent = cfg.plan1.price;
    const p1Period = document.getElementById("pricing-p1-period");
    if (p1Period && cfg.plan1.period) p1Period.textContent = cfg.plan1.period;
    const p1Desc = document.getElementById("pricing-p1-desc");
    if (p1Desc && cfg.plan1.desc) p1Desc.textContent = cfg.plan1.desc;
    const p1Btn = document.getElementById("pricing-p1-btn");
    if (p1Btn && cfg.plan1.name) {
      p1Btn.setAttribute("onclick", `openBookingModal('${cfg.plan1.name.replace(/'/g, "\\'")}')`);
    }
  }

  // Plan 2
  if (cfg.plan2) {
    const p2Badge = document.getElementById("pricing-p2-badge");
    if (p2Badge && cfg.plan2.badge) p2Badge.textContent = cfg.plan2.badge;
    const p2Name = document.getElementById("pricing-p2-name");
    if (p2Name && cfg.plan2.name) p2Name.textContent = cfg.plan2.name;
    const p2Price = document.getElementById("pricing-p2-price");
    if (p2Price && cfg.plan2.price) p2Price.textContent = cfg.plan2.price;
    const p2Period = document.getElementById("pricing-p2-period");
    if (p2Period && cfg.plan2.period) p2Period.textContent = cfg.plan2.period;
    const p2Desc = document.getElementById("pricing-p2-desc");
    if (p2Desc && cfg.plan2.desc) p2Desc.textContent = cfg.plan2.desc;
    const p2Btn = document.getElementById("pricing-p2-btn");
    if (p2Btn && cfg.plan2.name) {
      p2Btn.setAttribute("onclick", `openBookingModal('${cfg.plan2.name.replace(/'/g, "\\'")}')`);
    }
  }

  // Plan 3
  if (cfg.plan3) {
    const p3Badge = document.getElementById("pricing-p3-badge");
    if (p3Badge && cfg.plan3.badge) p3Badge.textContent = cfg.plan3.badge;
    const p3Name = document.getElementById("pricing-p3-name");
    if (p3Name && cfg.plan3.name) p3Name.textContent = cfg.plan3.name;
    const p3Price = document.getElementById("pricing-p3-price");
    if (p3Price && cfg.plan3.price) p3Price.textContent = cfg.plan3.price;
    const p3Period = document.getElementById("pricing-p3-period");
    if (p3Period && cfg.plan3.period) p3Period.textContent = cfg.plan3.period;
    const p3Desc = document.getElementById("pricing-p3-desc");
    if (p3Desc && cfg.plan3.desc) p3Desc.textContent = cfg.plan3.desc;
    const p3Btn = document.getElementById("pricing-p3-btn");
    if (p3Btn && cfg.plan3.name) {
      p3Btn.setAttribute("onclick", `openBookingModal('${cfg.plan3.name.replace(/'/g, "\\'")}')`);
    }
  }

  // 9. Teléfono de la Sede y Botón Llamar a la Escuela (Instalaciones Oficiales)
  const venueCallBtn = document.getElementById("venue-call-btn");
  const venueCallBtnText = document.getElementById("venue-call-btn-text");
  const venuePhoneRow = document.getElementById("venue-phone-row");
  const venuePhoneDisplay = document.getElementById("venue-phone-display");

  const rawPhone = (typeof cfg.callBtnPhone === "string" ? cfg.callBtnPhone : "").trim();
  const isPhoneConfigured = Boolean(rawPhone.length > 0 && cfg.callBtnEnabled !== false);

  if (isPhoneConfigured) {
    const cleanPhone = rawPhone.replace(/[^0-9+]/g, "");
    if (venueCallBtn) {
      venueCallBtn.href = `tel:${cleanPhone}`;
      venueCallBtn.classList.remove("hidden");
      venueCallBtn.style.display = "";
      if (venueCallBtnText) {
        venueCallBtnText.textContent = cfg.callBtnText || "📞 Llamar a la Escuela";
      }
    }
    if (venuePhoneRow) {
      venuePhoneRow.classList.remove("hidden");
      venuePhoneRow.style.display = "";
    }
    if (venuePhoneDisplay) {
      venuePhoneDisplay.href = `tel:${cleanPhone}`;
      venuePhoneDisplay.textContent = rawPhone;
    }
  } else {
    // Si no está definido el campo o está desactivado: NO ESTÁ ACTIVO (oculto en web y móvil)
    if (venueCallBtn) {
      venueCallBtn.classList.add("hidden");
      venueCallBtn.style.display = "none";
    }
    if (venuePhoneRow) {
      venuePhoneRow.classList.add("hidden");
      venuePhoneRow.style.display = "none";
    }
  }

  // 10. Pie de página
  const footerYear = document.getElementById("footer-copyright-year");
  if (footerYear) footerYear.textContent = cfg.copyrightYear;

  const footerVenue = document.getElementById("footer-venue-quote");
  if (footerVenue) {
    footerVenue.textContent = `Sede: ${cfg.venueName} • "${cfg.venueQuote}"`;
  }

  // 11. Galería de Videos de Redes Sociales
  renderSocialVideos(cfg);

  // 12. Sección Nuestros Ritmos y Niveles de Baile
  renderRitmosSection(cfg);

  // 13. Sección Nuestro Maestro Titular (Manuel Gonzales)
  const teacherSection = document.getElementById("profesor");
  const isTeacherEnabled = (cfg.teacherSectionEnabled !== false);
  if (teacherSection) {
    if (isTeacherEnabled) {
      teacherSection.classList.remove("hidden");
      teacherSection.style.display = "";

      const tBadge = document.getElementById("teacher-section-badge");
      if (tBadge) tBadge.textContent = cfg.teacherSectionBadge || "👨‍🏫 Nuestro Maestro";

      const tTitle = document.getElementById("teacher-section-title");
      if (tTitle) {
        const rawTitle = cfg.teacherSectionTitle || "Aprende con Manuel Gonzales";
        if (rawTitle.includes("Manuel Gonzales")) {
          tTitle.innerHTML = rawTitle.replace("Manuel Gonzales", '<span class="gold-gradient-text">Manuel Gonzales</span>');
        } else {
          tTitle.textContent = rawTitle;
        }
      }

      const tSub = document.getElementById("teacher-section-subtitle");
      if (tSub) tSub.textContent = cfg.teacherSectionSubtitle || "Paciencia garantizada, técnica clara y la mejor vibra para que disfrutes cada ritmo desde tu primera clase.";

      const tName = document.getElementById("teacher-card-name");
      if (tName) tName.textContent = cfg.teacherName || "Manuel Gonzales";

      const tRole = document.getElementById("teacher-card-role");
      if (tRole) tRole.textContent = cfg.teacherRole || "Director & Maestro Titular";

      const tBio = document.getElementById("teacher-card-bio");
      if (tBio) tBio.textContent = cfg.teacherBio || "";

      const tQuote = document.getElementById("teacher-card-quote");
      if (tQuote) tQuote.textContent = cfg.teacherQuote ? ('"' + cfg.teacherQuote + '"') : "";

      const tPhoto = document.getElementById("teacher-card-photo");
      if (tPhoto) {
        let photoUrl = (cfg.teacherPhoto || "./assets/profesor_manuel_gonzales.webp").trim();
        const picture = tPhoto.closest("picture");
        if (picture) {
          const sources = picture.querySelectorAll("source");
          sources.forEach(s => s.remove());
        }
        if (photoUrl.startsWith("data:")) {
          tPhoto.src = photoUrl;
        } else {
          const v = cfg._updatedAt || 1792950941232;
          const separator = photoUrl.includes("?") ? "&" : "?";
          tPhoto.src = photoUrl + separator + "v=" + v;
        }
      }

      const tPointsList = document.getElementById("teacher-card-points");
      if (tPointsList) {
        const rawPoints = cfg.teacherPoints || "";
        const points = Array.isArray(rawPoints) 
          ? rawPoints 
          : (rawPoints.includes("|") ? rawPoints.split("|") : rawPoints.split("\n")).map(s => s.trim()).filter(Boolean);
        tPointsList.innerHTML = points.map(p => `
          <li class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs sm:text-sm text-slate-200">
            <span class="w-5 h-5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-400 text-xs flex items-center justify-center shrink-0">✔</span>
            <span>${sanitizeHtml(p)}</span>
          </li>
        `).join("");
      }
    } else {
      teacherSection.classList.add("hidden");
      teacherSection.style.display = "none";
    }
  }
  document.querySelectorAll(".nav-link-profesor").forEach(el => {
    el.style.display = isTeacherEnabled ? "" : "none";
  });

  // 14. Sección Experiencias Reales (Testimonios con Foto / Avatar)
  const testimonialsSection = document.getElementById("testimonios");
  const isTestimonialsEnabled = (cfg.testimonialsSectionEnabled !== false);
  if (testimonialsSection) {
    if (isTestimonialsEnabled) {
      testimonialsSection.classList.remove("hidden");
      testimonialsSection.style.display = "";

      const tBadge = document.getElementById("testimonials-badge-text");
      if (tBadge) tBadge.textContent = cfg.testimonialsBadge || "⭐ Experiencias Reales";

      const tTitle = document.getElementById("testimonials-title-text");
      if (tTitle) {
        const rawTitle = cfg.testimonialsTitle || "Lo que dicen nuestros alumnos";
        if (rawTitle.includes("nuestros alumnos")) {
          tTitle.innerHTML = rawTitle.replace("nuestros alumnos", '<span class="gold-gradient-text">nuestros alumnos</span>');
        } else {
          tTitle.textContent = rawTitle;
        }
      }

      const tSub = document.getElementById("testimonials-subtitle-text");
      if (tSub) tSub.textContent = cfg.testimonialsSubtitle || "Personas que empezaron desde cero en Teotihuacán y hoy disfrutan cada paso en la pista.";

      const container = document.getElementById("testimonials-grid-container");
      if (container) {
        const items = Array.isArray(cfg.testimonials) && cfg.testimonials.length > 0 
          ? cfg.testimonials 
          : DEFAULT_SITE_CONFIG.testimonials;

        window._allTestimonialsCache = items;
        if (!window._testimonialsState) {
          const isMobileView = typeof window !== "undefined" && window.innerWidth < 768;
          window._testimonialsState = {
            filter: "all",
            pageSize: isMobileView ? 3 : 6,
            visibleCount: isMobileView ? 3 : 6
          };
        }
        renderTestimonialsGallery();
      }
    } else {
      testimonialsSection.classList.add("hidden");
      testimonialsSection.style.display = "none";
    }
  }
  document.querySelectorAll(".nav-link-testimonios").forEach(el => {
    el.style.display = isTestimonialsEnabled ? "" : "none";
  });

  // 15. Sección Sede & Ubicación
  const venueSection = document.getElementById("ubicacion");
  const isVenueEnabled = (cfg.venueSectionEnabled !== false);
  if (venueSection) {
    if (isVenueEnabled) {
      venueSection.classList.remove("hidden");
      venueSection.style.display = "";
    } else {
      venueSection.classList.add("hidden");
      venueSection.style.display = "none";
    }
  }
  document.querySelectorAll(".nav-link-ubicacion").forEach(el => {
    el.style.display = isVenueEnabled ? "" : "none";
  });

  // 16. Mochila del Alumno Dinámica
  const mochilaCard = document.getElementById("mochila-salsera-card");
  const isMochilaEnabled = (cfg.mochilaSectionEnabled !== false);
  if (mochilaCard) {
    if (isMochilaEnabled) {
      mochilaCard.classList.remove("hidden");
      mochilaCard.style.display = "";

      const mBadge = document.getElementById("mochila-badge-text");
      if (mBadge && cfg.mochilaBadge) mBadge.textContent = cfg.mochilaBadge;

      const mTitle = document.getElementById("mochila-title-text");
      if (mTitle && cfg.mochilaTitle) mTitle.textContent = cfg.mochilaTitle;

      const mochilaContainer = document.getElementById("mochila-items-container");
      if (mochilaContainer && Array.isArray(cfg.mochilaItems) && cfg.mochilaItems.length > 0) {
        const isSingleOdd = cfg.mochilaItems.length % 2 !== 0;
        mochilaContainer.innerHTML = cfg.mochilaItems.map((item, idx) => {
          const num = idx + 1;
          const isLastOdd = isSingleOdd && idx === cfg.mochilaItems.length - 1;
          const iconStr = sanitizeHtml(item.icon || "🎒");
          const titleStr = sanitizeHtml(item.title || "Elemento");
          const descStr = sanitizeHtml(item.desc || "");
          const colSpanClass = isLastOdd ? "sm:col-span-2" : "";

          return `
            <label class="mochila-item-label ${colSpanClass} flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-900/90 border border-white/[0.08] hover:border-amber-500/40 transition-all cursor-pointer select-none group" id="mochila-box-${num}">
              <input type="checkbox" id="mochila-check-${num}" onchange="toggleMochilaItem(${num})" class="w-5 h-5 rounded mt-0.5 accent-amber-400 cursor-pointer shrink-0">
              <div class="text-left">
                <span class="block text-xs font-bold text-white group-hover:text-amber-200 transition-colors flex items-center gap-1.5">
                  <span>${iconStr}</span> ${titleStr}
                </span>
                <span class="block text-[11px] text-slate-400 leading-snug mt-0.5">
                  ${descStr}
                </span>
              </div>
            </label>
          `;
        }).join("");

        if (typeof initMochilaChecklist === "function") {
          initMochilaChecklist();
        }
      }
    } else {
      mochilaCard.classList.add("hidden");
      mochilaCard.style.display = "none";
    }
  }

  // 17. Sección Preguntas Frecuentes (FAQ) Dinámicas
  const faqSection = document.getElementById("faq");
  const isFaqEnabled = (cfg.faqSectionEnabled !== false);
  if (faqSection) {
    if (isFaqEnabled) {
      faqSection.classList.remove("hidden");
      faqSection.style.display = "";

      const faqTitleEl = document.getElementById("faq-title-heading");
      if (faqTitleEl && cfg.faqTitle) {
        if (cfg.faqTitle.includes("Frecuentes")) {
          faqTitleEl.innerHTML = cfg.faqTitle.replace("Frecuentes", '<span class="gold-gradient-text">Frecuentes</span>');
        } else {
          faqTitleEl.textContent = cfg.faqTitle;
        }
      }

      const faqSubEl = document.getElementById("faq-subtitle-text");
      if (faqSubEl && cfg.faqSubtitle) {
        faqSubEl.textContent = cfg.faqSubtitle;
      }

      const faqContainer = document.getElementById("faq-accordion-container");
      if (faqContainer && Array.isArray(cfg.faqItems) && cfg.faqItems.length > 0) {
        faqContainer.innerHTML = cfg.faqItems.map((item, idx) => {
          const qStr = sanitizeHtml(item.question || "");
          let aStr = (item.answer || "")
            .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
            .replace(/on\w+="[^"]*"/g, "");

          return `
            <details class="glass-panel rounded-xl p-4 sm:p-5 border border-slate-800 group" ${idx === 0 ? "open" : ""}>
              <summary class="font-semibold text-white cursor-pointer list-none flex items-center justify-between">
                <span>${qStr}</span>
                <span class="theme-accent-text font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p class="text-slate-300 text-sm mt-3 pt-3 border-t border-slate-800 leading-relaxed">
                ${aStr}
              </p>
            </details>
          `;
        }).join("");
      }
    } else {
      faqSection.classList.add("hidden");
      faqSection.style.display = "none";
    }
  }

  // 14. Barra de Navegación Inferior Móvil Dinámica (Oculta botones de secciones desactivadas)
  updateMobileBottomBar(cfg);
}

/**
 * Sincroniza dinámicamente la barra de navegación inferior móvil.
 * Si una sección (como Ritmos) es desactivada en el panel, el botón se oculta
 * automáticamente y se reemplaza por otra sección activa (Maestro / Precios).
 */
function updateMobileBottomBar(cfg) {
  const bar = document.getElementById("mobile-bottom-bar");
  if (!bar) return;

  const isSched = cfg.scheduleSectionEnabled !== false;
  const isRitmos = cfg.ritmosSectionEnabled !== false;
  const isTeacher = cfg.teacherSectionEnabled !== false;
  const isPricing = cfg.pricingSectionEnabled !== false;
  const isVenue = cfg.venueSectionEnabled !== false;

  const items = [
    { id: "inicio", href: "#inicio", icon: "🌟", label: "Inicio" }
  ];

  if (isSched) {
    items.push({ id: "horarios", href: "#horarios", icon: "📅", label: "Horarios" });
  }

  if (isRitmos) {
    items.push({ id: "ritmos", href: "#ritmos", icon: "💃", label: "Ritmos" });
  } else if (isTeacher) {
    items.push({ id: "profesor", href: "#profesor", icon: "👨‍🏫", label: "Maestro" });
  } else if (isPricing) {
    items.push({ id: "precios", href: "#precios", icon: "💰", label: "Precios" });
  }

  if (isVenue) {
    items.push({ id: "ubicacion", href: "#ubicacion", icon: "📍", label: "Sede" });
  } else if (items.length < 4 && isPricing && !items.some(i => i.id === "precios")) {
    items.push({ id: "precios", href: "#precios", icon: "💰", label: "Precios" });
  }

  bar.innerHTML = items.map((item, idx) => `
    <a href="${item.href}" class="flex flex-col items-center justify-center py-1 px-3 min-w-[56px] min-h-[44px] ${idx === 0 ? 'text-amber-300' : 'text-slate-400 hover:text-white'} transition-colors">
      <span class="text-base leading-none">${item.icon}</span>
      <span class="text-[10px] ${idx === 0 ? 'font-bold' : 'font-medium'} mt-1">${item.label}</span>
    </a>
  `).join("");

  // Vincular eventos táctiles suaves
  bar.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const targetId = href.substring(1);
      e.preventDefault();

      if (targetId === 'inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        history.pushState(null, '', '#inicio');
        if (typeof updateActiveMobileBottomBar === 'function') updateActiveMobileBottomBar('inicio');
        return;
      }

      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const header = document.querySelector('header.sticky');
        const headerHeight = header ? header.offsetHeight : 76;
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: Math.max(0, targetPosition), behavior: 'smooth' });
        history.pushState(null, '', `#${targetId}`);
        if (typeof updateActiveMobileBottomBar === 'function') updateActiveMobileBottomBar(targetId);
      }
    });
  });
}

/**
 * Parsea y detecta la plataforma de video (Instagram, Facebook, YouTube, TikTok o MP4)
 * Soporta URLs directas o código completo <iframe> pegado por el usuario
 */
function parseVideoEmbedInfo(input, forcedType = "auto") {
  if (!input || !input.trim() || input.includes("example")) return null;
  let raw = input.trim();

  // 0. Si el usuario pegó un iframe completo, extraer el atributo src
  const iframeSrcMatch = raw.match(/<iframe[^>]*src=["']([^"']+)["'][^>]*>/i);
  let effectiveUrl = iframeSrcMatch ? iframeSrcMatch[1] : raw;

  // Determinar la plataforma: forzada o auto-detectada
  let platform = (forcedType && forcedType !== "auto") ? forcedType : "auto";
  if (platform === "auto") {
    if (/instagram\.com/i.test(effectiveUrl)) platform = "instagram";
    else if (/facebook\.com|fb\.watch/i.test(effectiveUrl)) platform = "facebook";
    else if (/youtube\.com|youtu\.be/i.test(effectiveUrl)) platform = "youtube";
    else if (/tiktok\.com/i.test(effectiveUrl)) platform = "tiktok";
    else if (/\.(mp4|webm|mov)(\?.*)?$/i.test(effectiveUrl)) platform = "direct";
    else platform = "web";
  }

  // 1. INSTAGRAM (Reels y Posts)
  if (platform === "instagram") {
    const igMatch = effectiveUrl.match(/instagram\.com\/(?:reel|p|tv)\/([a-zA-Z0-9_-]+)/i);
    const code = igMatch ? igMatch[1] : "";
    const cleanWatch = code ? `https://www.instagram.com/reel/${code}/` : effectiveUrl;
    const embedSrc = code ? `https://www.instagram.com/reel/${code}/embed/` : (iframeSrcMatch ? effectiveUrl : `${cleanWatch.replace(/\/$/, '')}/embed/`);

    return {
      platform: "instagram",
      platformName: "Instagram Reel",
      icon: "📸",
      badgeClass: "bg-pink-500/20 text-pink-300 border-pink-500/30",
      btnClass: "bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white hover:opacity-95 shadow-md shadow-rose-900/30",
      btnText: "Ver Reel en Instagram ↗",
      watchUrl: cleanWatch,
      iframeSrc: embedSrc,
      isInstagram: true
    };
  }

  // 2. FACEBOOK (Videos y Reels - Reproductor 100% Limpio sin texto ni comentarios)
  if (platform === "facebook") {
    let cleanWatch = effectiveUrl;
    // Si viene de un plugin de facebook con href=...
    const hrefMatch = effectiveUrl.match(/[?&]href=([^&]+)/i);
    if (hrefMatch) {
      try {
        cleanWatch = decodeURIComponent(hrefMatch[1]);
      } catch (e) {
        cleanWatch = hrefMatch[1];
      }
    }

    let embedSrc = effectiveUrl;
    if (!effectiveUrl.includes("plugins/video.php")) {
      embedSrc = `https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(cleanWatch)}&show_text=false&show_captions=false&width=267&t=0`;
    } else {
      // Asegurar parámetros limpios si ya venía como plugin
      if (!embedSrc.includes("show_text=false")) {
        embedSrc = embedSrc.replace(/show_text=(?:true|1)/gi, "show_text=false");
        if (!embedSrc.includes("show_text=")) embedSrc += "&show_text=false";
      }
      if (!embedSrc.includes("show_captions=false")) {
        embedSrc += "&show_captions=false";
      }
    }

    return {
      platform: "facebook",
      platformName: "Facebook Reel",
      icon: "📘",
      badgeClass: "bg-blue-500/20 text-blue-300 border-blue-500/30",
      btnClass: "bg-[#1877F2] hover:bg-[#166fe5] text-white shadow-md shadow-blue-900/30",
      btnText: "Ver en Facebook ↗",
      watchUrl: cleanWatch,
      iframeSrc: embedSrc,
      isFacebook: true
    };
  }

  // 3. YOUTUBE (Videos y Shorts)
  if (platform === "youtube") {
    const ytMatch = effectiveUrl.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
    const videoId = ytMatch ? ytMatch[1] : "";
    return {
      platform: "youtube",
      platformName: "YouTube",
      icon: "▶️",
      badgeClass: "bg-red-500/20 text-red-300 border-red-500/30",
      btnClass: "bg-red-600 hover:bg-red-500 text-white",
      btnText: "Ver en YouTube ↗",
      watchUrl: videoId ? `https://www.youtube.com/watch?v=${videoId}` : effectiveUrl,
      iframeSrc: videoId ? `https://www.youtube.com/embed/${videoId}` : effectiveUrl
    };
  }

  // 4. TIKTOK
  if (platform === "tiktok") {
    const ttMatch = effectiveUrl.match(/tiktok\.com\/.*\/video\/([0-9]+)/i);
    const ttId = ttMatch ? ttMatch[1] : "";
    return {
      platform: "tiktok",
      platformName: "TikTok",
      icon: "🎵",
      badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
      btnClass: "bg-slate-900 border border-cyan-400 text-cyan-300 hover:bg-slate-800",
      btnText: "Ver en TikTok ↗",
      watchUrl: effectiveUrl,
      iframeSrc: ttId ? `https://www.tiktok.com/embed/v2/${ttId}` : effectiveUrl
    };
  }

  // 5. ARCHIVO DIRECTO MP4 / WebM
  if (platform === "direct" || /\.(mp4|webm|mov)(\?.*)?$/i.test(effectiveUrl)) {
    return {
      platform: "direct",
      platformName: "Video en Vivo",
      icon: "🎥",
      badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      btnClass: "btn-gold text-xs",
      btnText: "Ver Video en Pantalla Completa ↗",
      watchUrl: effectiveUrl,
      isVideoFile: true,
      videoSrc: effectiveUrl
    };
  }

  // Fallback
  return {
    platform: "web",
    platformName: "Video Social",
    icon: "🎬",
    badgeClass: "bg-slate-800 text-slate-300 border-slate-700",
    btnClass: "btn-gold text-xs",
    btnText: "Ver Video ↗",
    watchUrl: effectiveUrl,
    iframeSrc: effectiveUrl
  };
}

/**
 * Renderiza la sección de videos de redes sociales y actualiza su visibilidad
 */
function renderSocialVideos(cfg) {
  const videoSection = document.getElementById("videos");
  const isVideoEnabled = (cfg.videoSectionEnabled !== false);

  if (videoSection) {
    if (isVideoEnabled) {
      videoSection.classList.remove("hidden");
      videoSection.style.display = "";
    } else {
      videoSection.classList.add("hidden");
      videoSection.style.display = "none";
    }
  }

  // Ocultar o mostrar links en el menú de navegación
  document.querySelectorAll(".nav-link-videos").forEach(el => {
    if (isVideoEnabled) {
      el.classList.remove("hidden");
      el.style.display = "";
    } else {
      el.classList.add("hidden");
      el.style.display = "none";
    }
  });

  if (!isVideoEnabled) return;

  // Actualizar textos del encabezado sin duplicaciones
  const badgeEl = document.getElementById("videos-badge-text");
  if (badgeEl && cfg.videoSectionBadge) {
    let cleanBadge = cfg.videoSectionBadge.trim();
    if (!cleanBadge.startsWith("🎬")) cleanBadge = "🎬 " + cleanBadge;
    badgeEl.textContent = cleanBadge;
  }

  const titleContainer = document.getElementById("videos-title-container");
  if (titleContainer) {
    const rawTitle = (cfg.videoSectionTitle || "Nuestras Clases en Acción").trim();
    if (/acci[oó]n$/i.test(rawTitle)) {
      const base = rawTitle.replace(/acci[oó]n$/i, "").trim();
      titleContainer.innerHTML = sanitizeHtml(base) + ' <span class="gold-gradient-text">Acción</span>';
    } else {
      const parts = rawTitle.split(/\s+/);
      if (parts.length > 1) {
        const lastWord = parts.pop();
        titleContainer.innerHTML = sanitizeHtml(parts.join(" ")) + ' <span class="gold-gradient-text">' + sanitizeHtml(lastWord) + '</span>';
      } else {
        titleContainer.textContent = rawTitle;
      }
    }
  }

  const subtitleEl = document.getElementById("videos-subtitle-text");
  if (subtitleEl && cfg.videoSectionSubtitle) {
    subtitleEl.textContent = cfg.videoSectionSubtitle;
  }

  const container = document.getElementById("videos-grid-container");
  if (!container) return;

  const rawVideos = [
    { enabled: cfg.video1Enabled !== false, type: cfg.video1Type || "instagram", title: cfg.video1Title || "Salsa Cubana", desc: cfg.video1Desc || "", url: cfg.video1Url || "" },
    { enabled: cfg.video2Enabled !== false, type: cfg.video2Type || "instagram", title: cfg.video2Title || "Cumbia y Ritmo", desc: cfg.video2Desc || "", url: cfg.video2Url || "" },
    { enabled: cfg.video3Enabled !== false, type: cfg.video3Type || "facebook", title: cfg.video3Title || "Ambiente Social", desc: cfg.video3Desc || "", url: cfg.video3Url || "" },
    { enabled: Boolean(cfg.video4Enabled), type: cfg.video4Type || "instagram", title: cfg.video4Title || "Coreografía", desc: cfg.video4Desc || "", url: cfg.video4Url || "" },
  ].filter(v => v.enabled);

  if (rawVideos.length === 0) {
    container.innerHTML = `
      <div class="col-span-full p-8 text-center glass-panel rounded-3xl border border-slate-800 text-slate-400 text-sm">
        <span class="text-3xl block mb-2">🎬</span>
        <p class="font-bold text-white mb-1">Próximamente videos de nuestras clases</p>
        <p class="text-xs text-slate-400">Activa los videos desde el Panel de Administración para ver las clases en acción.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = rawVideos.map((item, idx) => {
    const info = parseVideoEmbedInfo(item.url, item.type);
    if (!info) {
      // Tarjeta de previsualización / muestra estilizada si aún no hay enlace
      return `
        <div class="glass-panel p-6 rounded-3xl border theme-border flex flex-col justify-between theme-hover-border transition-all group">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold px-2.5 py-1 rounded-full theme-badge flex items-center gap-1.5">
                <span>🎬</span> Ritmo Salsero
              </span>
              <span class="text-xs text-slate-400">En Vivo</span>
            </div>
            <div class="relative w-full rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 p-8 flex flex-col items-center justify-center text-center overflow-hidden min-h-[300px]">
              <div class="w-16 h-16 rounded-full theme-icon-box border-2 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg">
                ▶
              </div>
              <h3 class="font-serif-title font-bold text-lg text-white mb-2">${item.title}</h3>
              <p class="text-xs text-slate-300 max-w-xs leading-relaxed">${item.desc || "Video de nuestras clases en Casa de Cultura Neteotiloyan."}</p>
            </div>
          </div>
          <a href="${cfg.instagramUrl || cfg.facebookUrl || '#'}" target="_blank" rel="noopener noreferrer" class="mt-4 w-full py-2.5 rounded-xl btn-outline-gold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2">
            <span>Ver Reels en Redes</span> ↗
          </a>
        </div>
      `;
    }

    // Tarjeta con reproductor embebido activo (Glassmorphism Luxury & Clean Player)
    return `
      <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/90 theme-hover-border transition-all duration-300 flex flex-col justify-between group shadow-2xl bg-gradient-to-b from-slate-900/80 via-slate-950/90 to-slate-900/80 hover:-translate-y-1.5">
        <div>
          <h3 class="font-serif-title font-bold text-lg text-white mb-1.5 theme-hover-accent transition-colors">${item.title}</h3>
          ${item.desc ? `<p class="text-xs text-slate-400 mb-3.5 line-clamp-2 leading-relaxed">${item.desc}</p>` : ''}
          
          <!-- Contenedor de Video (Clean Viewport) -->
          <div class="relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800/80 theme-hover-border flex items-center justify-center mx-auto shadow-2xl transition-all" style="height: 520px; min-height: 480px;">
            ${info.isInstagram ? `
              <!-- Máscara Clean Viewport para Instagram: Oculta cabecera externa y comentarios, dejando el video limpio -->
              <div class="w-full h-full overflow-hidden relative flex items-center justify-center bg-black">
                <iframe src="${info.iframeSrc}" class="w-full border-0 absolute" style="top: -50px; height: calc(100% + 105px); min-height: 580px; width: 100%; pointer-events: auto;" frameborder="0" scrolling="no" allowtransparency="true" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy"></iframe>
              </div>
            ` : (info.isVideoFile ? `
              <video src="${info.videoSrc}" controls playsinline preload="metadata" class="w-full h-full object-cover"></video>
            ` : `
              <!-- Reproductor Limpio Facebook / YouTube (show_text=false sin comentarios) -->
              <div class="w-full h-full overflow-hidden relative flex items-center justify-center bg-black">
                <iframe src="${info.iframeSrc}" class="w-full h-full border-0" frameborder="0" scrolling="no" allowtransparency="true" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy"></iframe>
              </div>
            `)}
          </div>
        </div>
        ${info.watchUrl ? `
          <a href="${info.watchUrl}" target="_blank" rel="noopener noreferrer" class="mt-4 w-full py-2.5 rounded-xl ${info.btnClass} text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]">
            <span>${info.btnText}</span>
          </a>
        ` : ''}
      </div>
    `;
  }).join("");
}

/**
 * Renderiza los textos y tarjetas de la sección Nuestros Ritmos y Niveles de Baile
 */
function renderRitmosSection(cfg) {
  if (!cfg) return;

  // Encabezado
  const badgeEl = document.getElementById("ritmos-badge-text");
  if (badgeEl && cfg.ritmosBadge) {
    badgeEl.textContent = cfg.ritmosBadge;
  }

  const titleEl = document.getElementById("ritmos-title-text");
  if (titleEl && cfg.ritmosTitle) {
    if (cfg.ritmosTitle.includes("Niveles de Baile")) {
      titleEl.innerHTML = cfg.ritmosTitle.replace("Niveles de Baile", '<span class="gold-gradient-text">Niveles de Baile</span>');
    } else {
      titleEl.textContent = cfg.ritmosTitle;
    }
  }

  const subtitleEl = document.getElementById("ritmos-subtitle-text");
  if (subtitleEl && cfg.ritmosSubtitle) {
    subtitleEl.textContent = cfg.ritmosSubtitle;
  }

  // Tarjetas 1 a 4
  for (let i = 1; i <= 4; i++) {
    const iconEl = document.getElementById(`ritmo-${i}-icon`);
    if (iconEl && cfg[`ritmo${i}Icon`]) iconEl.textContent = cfg[`ritmo${i}Icon`];

    const tagEl = document.getElementById(`ritmo-${i}-tag`);
    if (tagEl && cfg[`ritmo${i}Tag`]) tagEl.textContent = cfg[`ritmo${i}Tag`];

    const titleCardEl = document.getElementById(`ritmo-${i}-title`);
    if (titleCardEl && cfg[`ritmo${i}Title`]) {
      let tVal = String(cfg[`ritmo${i}Title`]).trim();
      const tLow = tVal.toLowerCase();
      if (tLow === "salsa principiantes" || tLow === "salsa básico" || tLow === "salsa basico") tVal = "Salsa Nivel Básico";
      else if (tLow === "salsa intermedios") tVal = "Salsa Nivel Intermedio";
      else if (tLow === "salsa avanzados") tVal = "Salsa Nivel Avanzado";
      else if (tLow === "cumbia intermedio") tVal = "Cumbia • Todos los Niveles";
      titleCardEl.textContent = tVal;
    }

    const subtitleCardEl = document.getElementById(`ritmo-${i}-subtitle`);
    if (subtitleCardEl && cfg[`ritmo${i}Subtitle`]) subtitleCardEl.textContent = cfg[`ritmo${i}Subtitle`];

    const descEl = document.getElementById(`ritmo-${i}-desc`);
    if (descEl && cfg[`ritmo${i}Desc`]) descEl.textContent = cfg[`ritmo${i}Desc`];

    const pointsEl = document.getElementById(`ritmo-${i}-points`);
    if (pointsEl && cfg[`ritmo${i}Points`]) {
      const lines = cfg[`ritmo${i}Points`].split("\n").map(l => l.trim()).filter(Boolean);
      if (lines.length > 0) {
        const bgCircle = i === 1 ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40" : (i === 2 ? "bg-blue-500/20 text-blue-400 border-blue-500/40" : (i === 3 ? "bg-rose-500/20 text-rose-400 border-rose-500/40" : "theme-badge"));
        pointsEl.innerHTML = lines.map(line => `
          <li class="flex items-start gap-2.5">
            <span class="w-4 h-4 rounded-full border ${bgCircle} flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold shadow-sm">✓</span>
            <span class="text-slate-300 leading-snug">${line}</span>
          </li>
        `).join("");
      }
    }
  }
}

// Sincronización remota para celulares y visitantes en internet (Netlify)
async function syncRemoteSiteConfig() {
  if (typeof window !== "undefined" && window.location.pathname.endsWith("admin.html")) {
    return;
  }
  try {
    if (typeof fetch === "function") {
      const resp = await fetch("./assets/site_config.json?v=" + Date.now(), { cache: "no-store" });
      if (resp.ok) {
        const remote = await resp.json();
        const localRaw = localStorage.getItem(SITE_CONFIG_STORAGE_KEY);
        let shouldApply = false;
        if (!localRaw) {
          shouldApply = true;
        } else {
          try {
            const local = JSON.parse(localRaw);
            if (!local.teacherPhoto || !local._updatedAt || (remote && remote._updatedAt && Number(remote._updatedAt) >= Number(local._updatedAt))) {
              shouldApply = true;
            }
          } catch(e) {
            shouldApply = true;
          }
        }
        if (shouldApply) {
          const merged = Object.assign({}, DEFAULT_SITE_CONFIG, remote);
          window.SITE_CONFIG = merged;
          try { localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(merged)); } catch(e) {}
          applySiteConfigToDOM(merged);
        }
      }
    }
  } catch (e) {
    // En file:// o sin red, opera con la configuración local
  }
}

// Sincronización en tiempo real entre pestañas (admin.html e index.html)
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === SITE_CONFIG_STORAGE_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        window.SITE_CONFIG = updated;
        applySiteConfigToDOM(updated);
      } catch (err) {}
    }
  });
}

// Sincronización en tiempo real desde Firebase Firestore (Nube)
function initCloudSiteConfigSync() {
  if (typeof window === "undefined" || !window.RitmoFirebase) return;
  if (!window.RitmoFirebase.isConfigured()) return;

  window.RitmoFirebase.listenSiteConfig(function (cloudData) {
    if (cloudData && typeof cloudData === "object") {
      var localRaw = localStorage.getItem(SITE_CONFIG_STORAGE_KEY);
      var shouldApply = true;
      if (localRaw) {
        try {
          var local = JSON.parse(localRaw);
          if (local._updatedAt && cloudData._updatedAt && Number(local._updatedAt) > Number(cloudData._updatedAt)) {
            shouldApply = false;
          }
        } catch(e) {}
      }
      if (shouldApply) {
        var merged = Object.assign({}, DEFAULT_SITE_CONFIG, cloudData);
        try {
          localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(merged));
        } catch (e) {}
        window.SITE_CONFIG = merged;
        applySiteConfigToDOM(merged);
      }
    }
  });
}

/**
 * Galería escalable de Experiencias Reales:
 * - Resumen dinámico de calificación promedio y total
 * - Filtros automáticos por clase cuando hay 4+ reseñas
 * - Paginación progresiva ("Ver más experiencias" / "Mostrar menos")
 * - Botón "Leer más" automático para comentarios largos
 */
function renderTestimonialsGallery() {
  const container = document.getElementById("testimonials-grid-container");
  const summaryBar = document.getElementById("testimonials-summary-bar");
  const paginationBar = document.getElementById("testimonials-pagination-bar");
  if (!container) return;

  const allItems = Array.isArray(window._allTestimonialsCache) ? window._allTestimonialsCache : [];
  const state = window._testimonialsState || { filter: "all", pageSize: 6, visibleCount: 6 };

  // 1. Calcular promedio de estrellas global
  const totalCount = allItems.length;
  const avgScore = totalCount > 0
    ? (allItems.reduce((acc, it) => acc + Math.min(5, Math.max(1, parseInt(it.stars, 10) || 5)), 0) / totalCount).toFixed(1)
    : "5.0";

  // 2. Filtrar según clase seleccionada
  const activeFilter = state.filter || "all";
  const filteredItems = activeFilter === "all"
    ? allItems
    : allItems.filter(it => {
        const r = (it.role || "").toLowerCase();
        if (activeFilter === "salsa-cubana") return r.includes("cubana");
        if (activeFilter === "salsa-linea") return r.includes("línea") || r.includes("linea");
        if (activeFilter === "cumbia") return r.includes("cumbia") && !r.includes("salsa");
        if (activeFilter === "salsa-cumbia") return r.includes("salsa") && r.includes("cumbia");
        return true;
      });

  // 3. Renderizar barra de resumen + filtros (filtros visibles automáticamente si hay 4+ reseñas)
  if (summaryBar) {
    const filterButtons = [
      { key: "all", label: "Todas (" + totalCount + ")" },
      { key: "salsa-cubana", label: "Salsa Cubana" },
      { key: "salsa-linea", label: "Salsa en Línea" },
      { key: "cumbia", label: "Cumbia" },
      { key: "salsa-cumbia", label: "Salsa & Cumbia" }
    ];

    const filtersHtml = totalCount >= 4
      ? `<div class="flex items-center justify-center flex-wrap gap-2">
          ${filterButtons.map(f => {
            const isAct = activeFilter === f.key;
            const cls = isAct
              ? "px-3.5 py-1.5 rounded-full text-xs font-extrabold theme-accent-bg shadow-sm cursor-pointer transition-all"
              : "px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 hover:text-white border border-white/[0.1] cursor-pointer transition-all";
            return `<button type="button" onclick="setTestimonialsFilter('${f.key}')" class="${cls}">${f.label}</button>`;
          }).join("")}
        </div>`
      : "";

    summaryBar.innerHTML = `
      <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-amber-400/25 shadow-sm">
        <span class="text-amber-400 text-sm tracking-wider">★★★★★</span>
        <span class="text-white font-extrabold text-sm">${avgScore}</span>
        <span class="text-slate-500">•</span>
        <span class="text-xs text-slate-300 font-medium">${totalCount} ${totalCount === 1 ? "experiencia real" : "experiencias reales"}</span>
      </div>
      ${filtersHtml}
    `;
  }

  // 4. Renderizar reseñas visibles
  if (filteredItems.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-8 px-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
        <p class="text-sm text-slate-300 font-medium">Aún no hay reseñas en esta categoría.</p>
        <button type="button" onclick="setTestimonialsFilter('all')" class="mt-2 text-xs text-amber-300 hover:underline font-bold cursor-pointer">Ver todas las experiencias</button>
      </div>
    `;
    if (paginationBar) paginationBar.innerHTML = "";
    return;
  }

  const visibleItems = filteredItems.slice(0, state.visibleCount);

  container.innerHTML = visibleItems.map((item, idx) => {
    const starsCount = Math.min(5, Math.max(1, parseInt(item.stars, 10) || 5));
    const starsHtml = "★".repeat(starsCount) + (starsCount < 5 ? `<span class="text-slate-600">${"★".repeat(5 - starsCount)}</span>` : "");
    const nameStr = sanitizeHtml(item.name || "Alumno");
    const roleStr = sanitizeHtml(item.role || "Ritmo Salsero");
    const rawText = String(item.text || "").trim();
    const isLong = rawText.length > 200;
    const shortText = isLong ? sanitizeHtml(rawText.slice(0, 195).trim()) + "…" : sanitizeHtml(rawText);
    const fullText = sanitizeHtml(rawText);
    const photoUrl = (item.photo || "").trim();
    const initials = nameStr.split(" ").map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase() || "RS";

    const avatarHtml = photoUrl
      ? `<div class="relative w-11 h-11 flex-shrink-0">
           <img src="${sanitizeHtml(photoUrl)}" alt="${nameStr}" loading="lazy"
             class="w-11 h-11 rounded-full object-cover border-2 border-amber-400/50 shadow" 
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
           <div class="hidden w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold items-center justify-center text-sm shadow">
             ${initials}
           </div>
         </div>`
      : `<div class="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold flex items-center justify-center text-sm shadow flex-shrink-0">
           ${initials}
         </div>`;

    const cardTextHtml = isLong
      ? `<p class="text-slate-200 text-xs sm:text-sm leading-relaxed italic">
           <span id="t-short-${idx}">“${shortText}”</span>
           <span id="t-full-${idx}" class="hidden">“${fullText}”</span>
         </p>
         <button type="button" onclick="toggleTestimonialReadMore(${idx}, this)" class="text-[11px] font-bold text-amber-300 hover:text-amber-200 hover:underline cursor-pointer mt-1">Leer más</button>`
      : `<p class="text-slate-200 text-xs sm:text-sm leading-relaxed italic">“${fullText}”</p>`;

    return `
      <div class="bg-[#0A0F1F]/90 p-6 sm:p-7 rounded-2xl border ${idx === 1 ? 'border-amber-400/40 shadow-xl' : 'border-white/[0.08] shadow-lg'} hover:border-amber-400/60 transition-all duration-300 flex flex-col justify-between group">
        <div class="space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-0.5 text-amber-400 text-sm tracking-wider">${starsHtml}</div>
          </div>
          ${cardTextHtml}
        </div>
        <div class="mt-6 pt-4 border-t border-white/[0.08] flex items-center gap-3">
          ${avatarHtml}
          <div class="min-w-0">
            <p class="text-white font-semibold text-xs sm:text-sm truncate">${nameStr}</p>
            <p class="text-slate-400 text-[11px] truncate">${roleStr}</p>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // 5. Renderizar paginación progresiva si hay más reseñas
  if (paginationBar) {
    const remaining = filteredItems.length - visibleItems.length;
    if (remaining > 0) {
      paginationBar.innerHTML = `
        <button type="button" onclick="loadMoreTestimonials()" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] hover:border-amber-400/50 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer active:scale-95">
          <span>Ver más experiencias</span>
          <span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-extrabold">+${remaining}</span>
        </button>
      `;
    } else if (filteredItems.length > state.pageSize) {
      paginationBar.innerHTML = `
        <button type="button" onclick="resetTestimonialsLimit()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer">
          <span>Mostrar menos</span>
        </button>
      `;
    } else {
      paginationBar.innerHTML = "";
    }
  }
}
window.renderTestimonialsGallery = renderTestimonialsGallery;

window.setTestimonialsFilter = function (filterKey) {
  if (!window._testimonialsState) return;
  window._testimonialsState.filter = filterKey || "all";
  window._testimonialsState.visibleCount = window._testimonialsState.pageSize;
  renderTestimonialsGallery();
};

window.loadMoreTestimonials = function () {
  if (!window._testimonialsState) return;
  window._testimonialsState.visibleCount += window._testimonialsState.pageSize;
  renderTestimonialsGallery();
};

window.resetTestimonialsLimit = function () {
  if (!window._testimonialsState) return;
  window._testimonialsState.visibleCount = window._testimonialsState.pageSize;
  renderTestimonialsGallery();
};

window.toggleTestimonialReadMore = function (idx, btn) {
  const shortEl = document.getElementById("t-short-" + idx);
  const fullEl = document.getElementById("t-full-" + idx);
  if (!shortEl || !fullEl) return;
  const showingFull = !fullEl.classList.contains("hidden");
  shortEl.classList.toggle("hidden", !showingFull);
  fullEl.classList.toggle("hidden", showingFull);
  if (btn) btn.textContent = showingFull ? "Leer más" : "Leer menos";
};

// Inicializar en DOMContentLoaded
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    applySiteConfigToDOM();
    syncRemoteSiteConfig();
    initCloudSiteConfigSync();
  });
}
