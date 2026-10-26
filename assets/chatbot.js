/**
 * RITMO SALSERO - ASISTENTE VIRTUAL PRE-WHATSAPP (CHATBOT)
 * Proporciona un asistente interactivo guiado en el sitio web para resolver
 * dudas frecuentes (precios, horarios, sede, ropa, pareja) y calificar prospectos
 * antes de enviarlos a WhatsApp con un mensaje estructurado.
 */

(function () {
  "use strict";

  // Estado del asistente
  const ChatState = {
    isOpen: false,
    leadData: {
      ritmo: "",
      nivel: "",
      asistencia: ""
    },
    history: []
  };

  function getSiteConfigSafe() {
    if (typeof window.SITE_CONFIG === "object" && window.SITE_CONFIG !== null) {
      return window.SITE_CONFIG;
    }
    try {
      const local = localStorage.getItem("ritmo_site_config");
      if (local) return JSON.parse(local);
    } catch (e) {}
    return {};
  }

  function getWhatsAppUrl(customMessage = null) {
    const cfg = getSiteConfigSafe();
    const phone = (cfg.whatsappNumber || "525512345678").replace(/[^0-9]/g, "");
    const msg = customMessage || cfg.whatsappMessage || "¡Hola! Me gustaría pedir informes sobre las clases de baile en Ritmo Salsero.";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
  }

  // Comprueba si el chatbot está habilitado en la configuración
  function isChatbotEnabled() {
    const cfg = getSiteConfigSafe();
    return cfg.chatbotEnabled !== false;
  }

  // Crear e inyectar el HTML del widget en el DOM
  function injectChatbotDOM() {
    if (document.getElementById("ritmo-chatbot-container")) return;

    const container = document.createElement("div");
    container.id = "ritmo-chatbot-container";
    container.className = "fixed z-50 pointer-events-none select-none font-sans";
    container.innerHTML = `
      <!-- Tooltip / Callout Flotante (Invitación a chatear) -->
      <div id="ritmo-chat-callout" class="pointer-events-auto fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom,0px))] right-20 md:bottom-7 md:right-24 z-40 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#0B1126]/95 border border-amber-500/40 shadow-[0_10px_30px_rgba(0,0,0,0.7)] backdrop-blur-md cursor-pointer hover:border-amber-400 transition-all duration-300 hover:scale-105 active:scale-95 group">
        <span class="flex h-2.5 w-2.5 relative">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <div class="text-left">
          <p class="text-[11px] font-bold text-white group-hover:text-amber-300 transition-colors flex items-center gap-1">
            <span>👋 ¿Dudas de las clases?</span>
          </p>
          <p class="text-[10px] text-slate-300">Consulta precios, horarios o inicia aquí</p>
        </div>
        <button type="button" id="ritmo-chat-callout-close" class="text-slate-400 hover:text-white text-xs ml-1 p-0.5" title="Ocultar aviso">✕</button>
      </div>

      <!-- Ventana Principal del Chatbot -->
      <div id="ritmo-chat-window" class="pointer-events-auto fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[390px] max-w-[420px] h-[580px] max-h-[85vh] flex flex-col rounded-3xl bg-[#060914]/98 border border-amber-500/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] backdrop-blur-2xl overflow-hidden transition-all duration-300 transform scale-95 opacity-0 pointer-events-none" style="display: none;">
        
        <!-- Header del Chat -->
        <div class="px-4 py-3.5 bg-gradient-to-r from-[#0C122B] via-[#0E1635] to-[#0A0E21] border-b border-amber-500/30 flex items-center justify-between flex-shrink-0">
          <div class="flex items-center gap-2.5">
            <div class="w-10 h-10 flex items-center justify-center flex-shrink-0">
              <img src="./assets/logo_opcion_4_transparente.png" alt="Ritmo Salsero" class="w-full h-full object-contain filter drop-shadow">
            </div>
            <div>
              <h3 class="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5 font-serif-title">
                Asistente Ritmo Salsero
                <span class="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 font-normal">BOT</span>
              </h3>
              <p class="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span class="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                En línea • Respuestas al instante
              </p>
            </div>
          </div>

          <div class="flex items-center gap-1">
            <button type="button" id="ritmo-chat-close-btn" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors" title="Cerrar chat">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <!-- Área de Mensajes -->
        <div id="ritmo-chat-messages" class="flex-1 p-4 overflow-y-auto space-y-3 scroll-smooth text-xs sm:text-sm">
          <!-- Inyectado dinámicamente -->
        </div>

        <!-- Indicador de "Escribiendo..." -->
        <div id="ritmo-chat-typing" class="px-4 py-1.5 text-[11px] text-amber-300 font-medium items-center gap-2 hidden flex-shrink-0">
          <span class="inline-flex gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style="animation-delay: 0ms"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style="animation-delay: 150ms"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style="animation-delay: 300ms"></span>
          </span>
          <span>Asistente está escribiendo...</span>
        </div>

        <!-- Opciones Rápidas (Chips / Botones de flujo) -->
        <div id="ritmo-chat-options" class="px-3 py-2 bg-slate-950/80 border-t border-slate-800/80 flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto flex-shrink-0">
          <!-- Inyectado dinámicamente -->
        </div>

        <!-- Barra de Entrada Libre / Footer -->
        <div class="p-2.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2 flex-shrink-0">
          <input type="text" id="ritmo-chat-input" placeholder="Pregunta algo (ej: precios, horarios...)" class="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-white text-xs focus:border-amber-400 focus:outline-none placeholder-slate-500">
          <button type="button" id="ritmo-chat-send-btn" class="w-9 h-9 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 flex items-center justify-center font-bold shadow transition-transform active:scale-95 flex-shrink-0" title="Enviar mensaje">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(container);
    attachChatbotEvents();
  }

  // Vincular eventos del Chatbot
  function attachChatbotEvents() {
    const windowEl = document.getElementById("ritmo-chat-window");
    const closeBtn = document.getElementById("ritmo-chat-close-btn");
    const calloutEl = document.getElementById("ritmo-chat-callout");
    const calloutClose = document.getElementById("ritmo-chat-callout-close");
    const inputEl = document.getElementById("ritmo-chat-input");
    const sendBtn = document.getElementById("ritmo-chat-send-btn");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => toggleChatWindow(false));
    }

    if (calloutEl) {
      calloutEl.addEventListener("click", (e) => {
        if (e.target.id === "ritmo-chat-callout-close") {
          e.stopPropagation();
          calloutEl.style.display = "none";
          try { sessionStorage.setItem("ritmo_callout_dismissed", "true"); } catch (err) {}
          return;
        }
        toggleChatWindow(true);
      });
    }

    if (calloutClose) {
      calloutClose.addEventListener("click", (e) => {
        e.stopPropagation();
        if (calloutEl) calloutEl.style.display = "none";
        try { sessionStorage.setItem("ritmo_callout_dismissed", "true"); } catch (err) {}
      });
    }

    // Interceptar el botón flotante de WhatsApp existente
    const floatingWaBtn = document.getElementById("floating-wa-btn");
    if (floatingWaBtn) {
      floatingWaBtn.addEventListener("click", function (e) {
        if (isChatbotEnabled()) {
          e.preventDefault();
          toggleChatWindow();
        }
      });
    }

    // Envío por teclado o botón
    if (sendBtn && inputEl) {
      const submitText = () => {
        const text = inputEl.value.trim();
        if (!text) return;
        inputEl.value = "";
        handleUserMessage(text);
      };

      sendBtn.addEventListener("click", submitText);
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitText();
        }
      });
    }

    // Actualizar URLs de WhatsApp en el header y footer
    updateDirectWhatsAppLinks();
  }

  function updateDirectWhatsAppLinks() {
    // El contacto por WhatsApp se reserva exclusivamente al completar el test de ritmo y nivel
  }

  // Abrir o cerrar la ventana
  function toggleChatWindow(forceState = null) {
    const windowEl = document.getElementById("ritmo-chat-window");
    const calloutEl = document.getElementById("ritmo-chat-callout");
    if (!windowEl) return;

    const willOpen = forceState !== null ? forceState : !ChatState.isOpen;
    ChatState.isOpen = willOpen;

    if (willOpen) {
      windowEl.style.display = "flex";
      // Reflow for transition
      void windowEl.offsetWidth;
      windowEl.classList.remove("opacity-0", "scale-95", "pointer-events-none");
      windowEl.classList.add("opacity-100", "scale-100", "pointer-events-auto");

      if (calloutEl) calloutEl.style.display = "none";

      // Si no hay mensajes previos, mostrar saludo inicial
      const messagesContainer = document.getElementById("ritmo-chat-messages");
      if (messagesContainer && messagesContainer.children.length === 0) {
        renderWelcomeFlow();
      }

      updateDirectWhatsAppLinks();

      // Focus en input
      const inputEl = document.getElementById("ritmo-chat-input");
      if (inputEl && window.innerWidth > 640) {
        setTimeout(() => inputEl.focus(), 300);
      }
    } else {
      windowEl.classList.remove("opacity-100", "scale-100", "pointer-events-auto");
      windowEl.classList.add("opacity-0", "scale-95", "pointer-events-none");
      setTimeout(() => {
        if (!ChatState.isOpen) windowEl.style.display = "none";
      }, 300);
    }
  }

  // Añadir mensaje a la vista
  function addMessage(sender, text, isHtml = false) {
    const container = document.getElementById("ritmo-chat-messages");
    if (!container) return;

    const msgDiv = document.createElement("div");
    msgDiv.className = "flex flex-col " + (sender === "user" ? "items-end" : "items-start") + " space-y-1 animate-fade-in";

    if (sender === "user") {
      msgDiv.innerHTML = `
        <div class="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-medium text-xs sm:text-sm shadow-md">
          ${escapeHtml(text)}
        </div>
        <span class="text-[10px] text-slate-500 pr-1">Tú</span>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="flex items-start gap-2 max-w-[90%]">
          <div class="w-6 h-6 flex-shrink-0 flex items-center justify-center mt-0.5">
            <img src="./assets/logo_opcion_4_transparente.png" alt="Bot" class="w-full h-full object-contain filter drop-shadow-sm">
          </div>
          <div class="flex-1">
            <div class="px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-slate-900/90 text-slate-100 border border-slate-800 text-xs sm:text-sm leading-relaxed shadow-sm">
              ${isHtml ? text : escapeHtml(text)}
            </div>
            <span class="text-[10px] text-slate-500 pl-1 mt-0.5 block">Asistente Ritmo Salsero</span>
          </div>
        </div>
      `;
    }

    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
  }

  // Mostrar u ocultar "Escribiendo..."
  function setTyping(isTyping) {
    const el = document.getElementById("ritmo-chat-typing");
    if (el) {
      if (isTyping) {
        el.classList.remove("hidden");
        el.classList.add("flex");
      } else {
        el.classList.add("hidden");
        el.classList.remove("flex");
      }
    }
  }

  // Responder con delay realista
  function botReply(text, isHtml = false, callback = null, delay = 350) {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      addMessage("bot", text, isHtml);
      if (typeof callback === "function") callback();
    }, delay);
  }

  // Renderizar botones de opciones (chips interactivos)
  function renderOptions(optionsList) {
    const container = document.getElementById("ritmo-chat-options");
    if (!container) return;

    container.innerHTML = "";
    if (!optionsList || optionsList.length === 0) return;

    optionsList.forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = opt.primary 
        ? "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer whitespace-nowrap"
        : "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 hover:border-amber-400 text-xs font-semibold shadow-sm transition-all active:scale-95 cursor-pointer whitespace-nowrap";
      btn.innerHTML = (opt.icon ? `<span>${opt.icon}</span> ` : "") + `<span>${opt.label}</span>`;
      btn.addEventListener("click", () => {
        container.innerHTML = "";
        opt.action();
      });
      container.appendChild(btn);
    });
  }

  // FLUJO 1: Saludo inicial y Menú Principal
  function renderWelcomeFlow() {
    const cfg = getSiteConfigSafe();
    const welcome = cfg.chatbotWelcome || "¡Hola! 👋 Te damos la bienvenida a Ritmo Salsero. Soy tu asistente virtual. ¿En qué te puedo orientar hoy?";

    botReply(welcome, false, () => {
      showMainMenuOptions();
    }, 250);
  }

  function showMainMenuOptions() {
    renderOptions([
      { icon: "🔥", label: "Quiero mi Primera Clase", primary: true, action: () => startLeadWizard() },
      { icon: "💰", label: "Precios y Paquetes", action: () => showPricesFlow() },
      { icon: "📅", label: "Días y Horarios", action: () => showScheduleFlow() },
      { icon: "📍", label: "Ubicación en Teotihuacán", action: () => showLocationFlow() },
      { icon: "👟", label: "¿Ocupo pareja o ropa especial?", action: () => showFaqFlow() },
      { icon: "👫", label: "¿Tienes con quién venir? Invítalo/a", action: () => showInviteFriendFlow() }
    ]);
  }

  // FLUJO: Precios y Paquetes
  function showPricesFlow() {
    addMessage("user", "Ver Precios y Paquetes");
    const cfg = getSiteConfigSafe();
    const p1 = cfg.plan1 || { name: "Clase Suelta", price: "$70", period: "/ clase" };
    const p2 = cfg.plan2 || { name: "Mensualidad Individual", price: "$450", period: "/ mes" };
    const p3 = cfg.plan3 || { name: "Paquete Parejas", price: "$800", period: "/ mes por pareja" };

    const html = `
      <p class="font-bold text-amber-300 mb-1.5">💰 Inversión y Paquetes en Ritmo Salsero:</p>
      <ul class="space-y-1.5 text-xs text-slate-200">
        <li>• <strong class="text-white">${escapeHtml(p1.name)}:</strong> <span class="text-amber-300 font-bold">${escapeHtml(p1.price)}</span> ${escapeHtml(p1.period)}</li>
        <li>• <strong class="text-white">${escapeHtml(p2.name)}:</strong> <span class="text-amber-300 font-bold">${escapeHtml(p2.price)}</span> ${escapeHtml(p2.period)} <span class="text-[10px] bg-amber-400/20 text-amber-300 px-1 py-0.2 rounded font-bold">Más Popular</span></li>
        <li>• <strong class="text-white">${escapeHtml(p3.name)}:</strong> <span class="text-amber-300 font-bold">${escapeHtml(p3.price)}</span> ${escapeHtml(p3.period)}</li>
      </ul>
      <p class="text-[11px] text-amber-300 mt-2 font-medium">🏛️ <em>Nota: Al ser sede en Casa de Cultura, se cubre una cuota de inscripción accesible del recinto.</em></p>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "🔥", label: "Apartar mi Primera Clase", primary: true, action: () => startLeadWizard() },
        { icon: "📅", label: "Ver Horarios", action: () => showScheduleFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  // Generador dinámico de resumen de Días y Horarios
  function buildScheduleSummaryHtml() {
    const cfg = getSiteConfigSafe();
    const venue = cfg.venueName || "Casa de Cultura Neteotiloyan";

    let scheduleData = null;
    try {
      const raw = localStorage.getItem("ritmo_salsero_schedule_v10");
      if (raw) scheduleData = JSON.parse(raw);
    } catch (e) {}

    const defaultDays = [
      {
        day: "Lunes",
        items: [
          { time: "7:00 PM - 8:00 PM", ritmo: "Salsa Cubana", level: "Nivel Intermedio (Rueda de Casino)" },
          { time: "8:00 PM - 9:00 PM", ritmo: "Cumbia & Sonidero", level: "Todos los Niveles (Técnica y Vueltas)" }
        ]
      },
      {
        day: "Martes",
        items: [
          { time: "7:00 PM - 8:00 PM", ritmo: "Salsa Cubana", level: "¡Desde Cero! (Bases y Conteo)" },
          { time: "8:00 PM - 9:00 PM", ritmo: "Salsa en Línea", level: "Principiante (Técnica On 1 y Giros)" }
        ]
      },
      {
        day: "Jueves",
        items: [
          { time: "7:00 PM - 8:00 PM", ritmo: "Salsa Cubana", level: "Nivel Intermedio (Figuras y Musicalidad)" },
          { time: "8:00 PM - 9:00 PM", ritmo: "Salsa en Línea", level: "Principiante (Transiciones y Fluidez)" }
        ]
      },
      {
        day: "Viernes",
        items: [
          { time: "7:00 PM - 8:00 PM", ritmo: "Salsa Cubana", level: "¡Desde Cero! (Repaso y Práctica)" },
          { time: "8:00 PM - 9:00 PM", ritmo: "Cumbia & Sonidero", level: "Todos los Niveles (Social & Sabor)" }
        ]
      }
    ];

    let dayList = defaultDays;
    if (scheduleData && scheduleData.days && scheduleData.slots) {
      const extracted = [];
      const order = [1, 2, 4, 5];
      order.forEach(dayIdx => {
        const d = scheduleData.days[dayIdx];
        if (d && d.hasClasses && Array.isArray(d.classes) && d.classes.length > 0) {
          const items = d.classes.map(c => {
            const slot = scheduleData.slots[c.slotIndex];
            const time = slot ? slot.time.replace(" a ", " - ") : "7:00 PM - 8:00 PM";
            const focus = c.focus ? ` • ${c.focus}` : "";
            return {
              time: time,
              ritmo: c.title || "Clase",
              level: (c.level || "") + focus
            };
          });
          extracted.push({ day: d.name || "Día", items });
        }
      });
      if (extracted.length > 0) dayList = extracted;
    }

    const cardsHtml = dayList.map(d => `
      <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-1.5 shadow-sm">
        <div class="flex items-center justify-between border-b border-slate-800 pb-1">
          <span class="font-bold text-amber-300 flex items-center gap-1.5">
            <span>📆</span> ${escapeHtml(d.day)}
          </span>
          <span class="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">2 clases</span>
        </div>
        ${d.items.map(it => `
          <div class="flex items-start justify-between gap-1.5 text-[11px] pt-0.5">
            <div class="leading-snug">
              <span class="font-semibold text-white">• ${escapeHtml(it.ritmo)}</span>
              <span class="text-[10px] text-slate-400 block pl-2">${escapeHtml(it.level)}</span>
            </div>
            <span class="font-mono text-[10px] text-amber-300 whitespace-nowrap bg-amber-400/10 border border-amber-400/20 px-1.5 py-0.5 rounded font-bold">${escapeHtml(it.time)}</span>
          </div>
        `).join("")}
      </div>
    `).join("");

    return `
      <p class="font-bold text-amber-300 mb-1 flex items-center gap-1.5">
        <span>📅</span> Días y Horarios Oficiales:
      </p>
      <div class="space-y-1.5 mb-2 max-h-[250px] overflow-y-auto pr-1">
        ${cardsHtml}
      </div>
      <div class="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-300 space-y-0.5">
        <p>🏛️ <strong>Sede:</strong> ${escapeHtml(venue)}</p>
        <p class="text-slate-400 text-[10px]">🛑 <em>Miércoles, Sábado y Domingo no hay clases presenciales.</em></p>
      </div>
      <div class="mt-2 pt-1 border-t border-slate-800/80">
        <button type="button" onclick="if(typeof openAddToCalendarModal==='function'){openAddToCalendarModal();}else if(window.openAddToCalendarModal){window.openAddToCalendarModal();}" class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 hover:bg-amber-400/20 text-xs font-bold transition-all shadow-sm active:scale-95">
          <span>📅</span> Sincronizar en mi Calendario
        </button>
      </div>
    `;
  }

  // FLUJO: Horarios y Ritmos
  function showScheduleFlow() {
    addMessage("user", "Ver Días y Horarios");
    const html = buildScheduleSummaryHtml();

    botReply(html, true, () => {
      renderOptions([
        { icon: "🎯", label: "Apartar mi lugar", primary: true, action: () => startLeadWizard() },
        { icon: "📅", label: "Guardar en Calendario", action: () => { if (typeof openAddToCalendarModal === 'function') openAddToCalendarModal(); else if(window.openAddToCalendarModal) window.openAddToCalendarModal(); } },
        { icon: "💰", label: "Ver Precios", action: () => showPricesFlow() },
        { icon: "📍", label: "¿Dónde están ubicados?", action: () => showLocationFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  // FLUJO: Ubicación
  function showLocationFlow() {
    addMessage("user", "Ubicación en Teotihuacán");
    const cfg = getSiteConfigSafe();
    const address = cfg.addressFull || "Casa de Cultura Neteotiloyan, Av. 16 de Septiembre s/n, Centro, San Martín de las Pirámides, Edo. Méx.";
    const maps = cfg.mapsUrl || "https://maps.google.com/?q=Casa+de+Cultura+Neteotiloyan";

    const html = `
      <p class="font-bold text-amber-300 mb-1">📍 Nuestra Sede Principal:</p>
      <p class="text-xs text-slate-200 leading-relaxed mb-2">
        ${escapeHtml(address)}
      </p>
      <p class="text-[11px] text-slate-300">
        Salón amplio, ventilado y seguro en el corazón del Valle de Teotihuacán.
      </p>
      <div class="mt-2.5">
        <a href="${escapeHtml(maps)}" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-amber-400/40 text-amber-300 hover:bg-amber-400/10 text-xs font-bold transition-colors">
          <span>🗺️</span> Abrir en Google Maps
        </a>
      </div>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "🔥", label: "Apartar mi lugar", primary: true, action: () => startLeadWizard() },
        { icon: "💰", label: "Ver Precios", action: () => showPricesFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  // FLUJO: Dudas Frecuentes (Pareja / Ropa)
  function showFaqFlow() {
    addMessage("user", "¿Necesito pareja o experiencia?");

    const html = `
      <p class="font-bold text-amber-300 mb-1.5">👟 Las 2 Dudas Más Frecuentes:</p>
      <div class="space-y-2 text-xs text-slate-200">
        <p>1️⃣ <strong>¿Ocupo llevar pareja?</strong><br>
        <span class="text-slate-300">¡Para nada! Más del 85% de los alumnos asisten solos. En clase rotamos continuamente para que todos bailen y aprendan a guiar y seguir.</span></p>
        
        <p>2️⃣ <strong>¿Y si creo tener dos pies izquierdos?</strong><br>
        <span class="text-slate-300">El maestro Manuel Gonzales enseña paso a paso con paciencia absoluta. Todos empezamos desde cero y en pocas semanas ya estás bailando con confianza.</span></p>

        <p>3️⃣ <strong>¿Qué ropa y calzado llevar?</strong><br>
        <span class="text-slate-300">Ropa cómoda con la que te sientas libre. Calzado con suela lisa o tenis cómodos para girar sin dificultad.</span></p>
      </div>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "🎒", label: "Ver Mochila del Alumno (Checklist)", action: () => scrollToMochilaCard() },
        { icon: "👫", label: "¿Tienes con quién venir? Invítalo/a", action: () => showInviteFriendFlow() },
        { icon: "🔥", label: "¡Me convencí! Quiero mi clase", primary: true, action: () => startLeadWizard() },
        { icon: "💰", label: "Ver Precios", action: () => showPricesFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  // FLUJO: Invitar a Pareja o Amigo/a por WhatsApp
  function showInviteFriendFlow() {
    addMessage("user", "¿Tienes con quién venir? Invítalo/a");

    const html = `
      <p class="font-bold text-amber-300 mb-1.5">👫 ¡Bailar Acompañado es Más Divertido!</p>
      <p class="text-xs text-slate-200 leading-relaxed mb-2">
        ¿Quieres venir con tu pareja, un amigo/a o familiar? Diseñamos un generador de invitaciones para que le envíes un mensaje personalizado por WhatsApp con un solo clic.
      </p>
      <div class="p-2.5 rounded-xl bg-slate-900 border border-amber-500/30 text-xs text-slate-300 space-y-1 mb-2">
        <p>• <strong>Mi Pareja:</strong> Mensaje cariñoso con paquete dúo.</p>
        <p>• <strong>Amigo/a o Familiar:</strong> Invitación animada para no faltar.</p>
      </div>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "📲", label: "Crear Invitación en WhatsApp", primary: true, action: () => {
          if (typeof window.openInviteFriendModal === 'function') {
            window.openInviteFriendModal();
          }
        }},
        { icon: "💰", label: "Ver Paquetes en Pareja", action: () => showPricesFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  function scrollToMochilaCard() {
    const el = document.getElementById("mochila-salsera-card");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("ring-2", "ring-amber-400");
      setTimeout(() => el.classList.remove("ring-2", "ring-amber-400"), 2000);
    }
  }

  // FLUJO ASISTIDO: WIZARD DE CALIFICACIÓN DE PROSPECTO (LEAD)
  function startLeadWizard() {
    addMessage("user", "¡Quiero mi Primera Clase!");
    ChatState.leadData = { ritmo: "", nivel: "", asistencia: "" };

    const reply = "¡Excelente decisión! 🌟 Dar el primer paso es lo más emocionante.<br><br><strong>¿Qué ritmo te llama más la atención aprender?</strong>";
    botReply(reply, true, () => {
      renderOptions([
        { icon: "🇨🇺", label: "Salsa Cubana", action: () => selectLeadRitmo("Salsa Cubana") },
        { icon: "🌟", label: "Salsa en Línea", action: () => selectLeadRitmo("Salsa en Línea") },
        { icon: "💃", label: "Cumbia & Sonidero", action: () => selectLeadRitmo("Cumbia") },
        { icon: "✨", label: "Quiero aprender de todo", action: () => selectLeadRitmo("Salsa y Cumbia (Todo)") }
      ]);
    });
  }

  function selectLeadRitmo(ritmo) {
    ChatState.leadData.ritmo = ritmo;
    addMessage("user", ritmo);

    const reply = `¡${ritmo} tiene un ritmo increíble! 🎶<br><br><strong>¿Cuál es tu nivel actual de baile?</strong>`;
    botReply(reply, true, () => {
      renderOptions([
        { icon: "🌱", label: "Empiezo totalmente de cero", action: () => selectLeadNivel("Empiezo desde cero") },
        { icon: "🎵", label: "Ya tengo algo de ritmo", action: () => selectLeadNivel("Conocimientos básicos") },
        { icon: "🔥", label: "Nivel intermedio / Avanzado", action: () => selectLeadNivel("Intermedio") }
      ]);
    });
  }

  function selectLeadNivel(nivel) {
    ChatState.leadData.nivel = nivel;
    addMessage("user", nivel);

    const reply = "¡Perfecto para ubicarnos en el mejor grupo! 👏<br><br><strong>¿Asistirás solo(a) o con acompañante?</strong>";
    botReply(reply, true, () => {
      renderOptions([
        { icon: "👤", label: "Asistiré solo(a)", action: () => selectLeadAsistencia("Iré solo(a)") },
        { icon: "👥", label: "En pareja", action: () => selectLeadAsistencia("En pareja") },
        { icon: "🎉", label: "Con amigos / familia", action: () => selectLeadAsistencia("Con amigos/familia") }
      ]);
    });
  }

  function selectLeadAsistencia(asistencia) {
    ChatState.leadData.asistencia = asistencia;
    addMessage("user", asistencia);

    const { ritmo, nivel } = ChatState.leadData;
    const isPassEnabled = Boolean(window.SITE_CONFIG && window.SITE_CONFIG.digitalPassEnabled === true);

    if (isPassEnabled) {
      const folio = (window.RitmoDigitalPass && typeof window.RitmoDigitalPass.generateFolio === "function") 
        ? window.RitmoDigitalPass.generateFolio() 
        : ("RS-2026-" + Math.floor(1000 + Math.random() * 9000));
      
      ChatState.leadData.folio = folio;

      const customMessage = `¡Hola Manuel! Generé mi Pase Digital VIP en la página web (Folio: *${folio}*):\n• Ritmo: *${ritmo}*\n• Nivel: *${nivel}*\n• Asistencia: *${asistencia}*\n¿Cuándo puedo asistir a Casa de Cultura para mi primera clase? ¡Gracias!`;
      const waUrl = getWhatsAppUrl(customMessage);

      const html = `
        <div class="p-3 rounded-2xl bg-gradient-to-b from-amber-500/20 via-slate-950 to-slate-950 border border-amber-400/50 shadow-md space-y-2 mb-2">
          <div class="flex items-center justify-between border-b border-amber-500/20 pb-1.5">
            <span class="text-[10px] font-bold text-amber-300 tracking-wider">🎟️ PASE DIGITAL EMITIDO</span>
            <span class="text-[10px] font-mono text-slate-400">${escapeHtml(folio)}</span>
          </div>
          <div class="text-xs space-y-1">
            <p>• <strong>Ritmo:</strong> <span class="text-amber-300 font-semibold">${escapeHtml(ritmo)}</span></p>
            <p>• <strong>Nivel:</strong> ${escapeHtml(nivel)}</p>
            <p>• <strong>Modalidad:</strong> ${escapeHtml(asistencia)}</p>
            <p class="text-[11px] text-slate-300">🏛️ Sede: Casa de Cultura Neteotiloyan</p>
          </div>
        </div>
        
        <div class="space-y-1.5">
          <button type="button" onclick="if(window.RitmoDigitalPass) window.RitmoDigitalPass.open({ folio: '${folio}', ritmo: '${escapeHtml(ritmo)}', nivel: '${escapeHtml(nivel)}', asistencia: '${escapeHtml(asistencia)}' });" class="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-400/40 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow">
            <span>🎟️</span> Ver y Descargar Pase (HD)
          </button>

          <a href="${waUrl}" target="_blank" class="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-bold text-xs shadow-lg transition-transform active:scale-95">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            <span>📲 Enviar Pase a Manuel por WhatsApp</span>
          </a>
        </div>
      `;

      botReply(html, true, () => {
        renderOptions([
          { icon: "🎟️", label: "Ver mi Pase VIP", primary: true, action: () => {
            if (window.RitmoDigitalPass) {
              window.RitmoDigitalPass.open({ folio: folio, ritmo: ritmo, nivel: nivel, asistencia: asistencia });
            }
          }},
          { icon: "🔄", label: "Nueva consulta", action: () => showMainMenuOptions() }
        ]);
      });
    } else {
      const customMessage = `¡Hola Manuel! Me gustaría iniciar mis clases en Ritmo Salsero (Casa de Cultura Neteotiloyan):\n• Ritmo de interés: *${ritmo}*\n• Nivel actual: *${nivel}*\n• Modalidad: *${asistencia}*\n¿Cuándo puedo asistir para mi primera clase? ¡Muchas gracias!`;
      const waUrl = getWhatsAppUrl(customMessage);

      const html = `
        <div class="p-3 rounded-2xl bg-slate-900 border border-slate-800 shadow-md space-y-1.5 mb-2">
          <p class="text-[10px] font-bold text-amber-300 uppercase tracking-wider">🎯 Resumen de tu selección</p>
          <div class="text-xs space-y-1 text-slate-200">
            <p>• <strong>Ritmo:</strong> <span class="text-amber-300 font-semibold">${escapeHtml(ritmo)}</span></p>
            <p>• <strong>Nivel:</strong> ${escapeHtml(nivel)}</p>
            <p>• <strong>Modalidad:</strong> ${escapeHtml(asistencia)}</p>
            <p class="text-[11px] text-slate-400">🏛️ Sede: Casa de Cultura Neteotiloyan</p>
          </div>
        </div>
        
        <div>
          <a href="${waUrl}" target="_blank" class="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-bold text-xs shadow-lg transition-transform active:scale-95">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            <span>📲 Contactar a Manuel por WhatsApp</span>
          </a>
        </div>
      `;

      botReply(html, true, () => {
        renderOptions([
          { icon: "💬", label: "Enviar mensaje a Manuel", primary: true, action: () => window.open(waUrl, "_blank") },
          { icon: "🔄", label: "Nueva consulta", action: () => showMainMenuOptions() }
        ]);
      });
    }
  }

  // MANEJO DE ENTRADA LIBRE DE TEXTO (Detector inteligente de palabras clave)
  function handleUserMessage(rawText) {
    if (window.RitmoAnalytics && typeof window.RitmoAnalytics.trackEvent === "function") {
      window.RitmoAnalytics.trackEvent("chatbot_message");
    }
    addMessage("user", rawText);
    const query = rawText.toLowerCase().trim();

    // 0. Invitar a Pareja, Amigo/a o Familiar (Viral WhatsApp)
    if (query.includes("invit") || query.includes("amig") || query.includes("familiar") || query.includes("acompañ") || query.includes("acompana")) {
      showInviteFriendFlowDirect();
      return;
    }

    // 0.1 Mochila del Alumno / Checklist de qué llevar
    if (query.includes("mochila") || query.includes("checklist") || query.includes("que llevar") || query.includes("qué llevar") || query.includes("toalla") || query.includes("sudor")) {
      showMochilaFlowDirect();
      return;
    }

    // 1. Precios / Costos
    if (query.includes("precio") || query.includes("costo") || query.includes("cuanto") || query.includes("cuánto") || query.includes("vale") || query.includes("mensual") || query.includes("paquete") || query.includes("pago") || query.includes("inversion")) {
      showPricesFlowDirect();
      return;
    }

    // 2. Horarios / Días / Calendario
    if (query.includes("horario") || query.includes("hora") || query.includes("dia") || query.includes("días") || query.includes("dias") || query.includes("sabado") || query.includes("sábado") || query.includes("semana") || query.includes("cuando") || query.includes("cuándo") || query.includes("calendario") || query.includes("calendar") || query.includes("recordatorio")) {
      showScheduleFlowDirect();
      return;
    }

    // 3. Ubicación / Dónde
    if (query.includes("donde") || query.includes("dónde") || query.includes("ubicacion") || query.includes("ubicación") || query.includes("llegar") || query.includes("direccion") || query.includes("dirección") || query.includes("mapa") || query.includes("neteotiloyan") || query.includes("sede")) {
      showLocationFlowDirect();
      return;
    }

    // 4. Dudas de principiantes / Pareja / Ropa
    if (query.includes("pareja") || query.includes("solo") || query.includes("sola") || query.includes("ropa") || query.includes("tenis") || query.includes("zapato") || query.includes("llevar") || query.includes("empezar") || query.includes("cero")) {
      showFaqFlowDirect();
      return;
    }

    // 5. Maestro Manuel
    if (query.includes("manuel") || query.includes("profesor") || query.includes("maestro") || query.includes("quien") || query.includes("quién")) {
      const cfg = getSiteConfigSafe();
      const teacherName = cfg.teacherName || "Manuel Gonzales";
      const teacherRole = cfg.teacherRole || "Director & Maestro Titular";
      const bio = cfg.teacherBio || "Bailarín e instructor con más de 8 años de trayectoria formando bailarines sociales en el Valle de Teotihuacán con calidez y paciencia.";

      const html = `
        <p class="font-bold text-amber-300 mb-1">👨‍🏫 ${escapeHtml(teacherName)}</p>
        <p class="text-[11px] text-amber-400 font-semibold mb-1">${escapeHtml(teacherRole)}</p>
        <p class="text-xs text-slate-200 leading-relaxed mb-2">${escapeHtml(bio)}</p>
      `;
      botReply(html, true, () => {
        renderOptions([
          { icon: "🔥", label: "Quiero tomar clase con Manuel", primary: true, action: () => startLeadWizard() },
          { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
        ]);
      });
      return;
    }

    // 6. Respuesta orientadora sin enlace prematuro a WhatsApp
    const defaultMsg = `
      <p class="text-xs text-slate-200 leading-relaxed mb-1.5">
        Puedo orientarte con toda la información de <strong>precios, días y horarios, ubicación y vestimenta</strong>.
      </p>
      <p class="text-[11px] text-slate-300">
        Para comunicarte directamente con el profesor <strong>Manuel Gonzales</strong>, completa primero tus datos (ritmo y nivel) y te conectaré a su WhatsApp con tu ficha lista.
      </p>
    `;

    botReply(defaultMsg, true, () => {
      renderOptions([
        { icon: "🎯", label: "Apartar lugar y contactar", primary: true, action: () => startLeadWizard() },
        { icon: "💰", label: "Ver Precios", action: () => showPricesFlow() },
        { icon: "📅", label: "Ver Horarios", action: () => showScheduleFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  // Versiones directas para el NLP (sin mensaje duplicado del usuario)
  function showPricesFlowDirect() {
    const cfg = getSiteConfigSafe();
    const p1 = cfg.plan1 || { name: "Clase Suelta", price: "$70", period: "/ clase" };
    const p2 = cfg.plan2 || { name: "Mensualidad Individual", price: "$450", period: "/ mes" };
    const p3 = cfg.plan3 || { name: "Paquete Parejas", price: "$800", period: "/ mes por pareja" };

    const html = `
      <p class="font-bold text-amber-300 mb-1.5">💰 Precios de Ritmo Salsero:</p>
      <ul class="space-y-1.5 text-xs text-slate-200">
        <li>• <strong class="text-white">${escapeHtml(p1.name)}:</strong> <span class="text-amber-300 font-bold">${escapeHtml(p1.price)}</span> ${escapeHtml(p1.period)}</li>
        <li>• <strong class="text-white">${escapeHtml(p2.name)}:</strong> <span class="text-amber-300 font-bold">${escapeHtml(p2.price)}</span> ${escapeHtml(p2.period)}</li>
        <li>• <strong class="text-white">${escapeHtml(p3.name)}:</strong> <span class="text-amber-300 font-bold">${escapeHtml(p3.price)}</span> ${escapeHtml(p3.period)}</li>
      </ul>
      <p class="text-[11px] text-amber-300 mt-2 font-medium">🏛️ <em>Nota: Al ser sede en Casa de Cultura, se cubre una cuota de inscripción accesible del recinto.</em></p>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "🎯", label: "Apartar mi lugar", primary: true, action: () => startLeadWizard() },
        { icon: "📅", label: "Ver Horarios", action: () => showScheduleFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  function showScheduleFlowDirect() {
    const html = buildScheduleSummaryHtml();

    botReply(html, true, () => {
      renderOptions([
        { icon: "🎯", label: "Apartar mi lugar", primary: true, action: () => startLeadWizard() },
        { icon: "📅", label: "Guardar en Calendario", action: () => { if (typeof openAddToCalendarModal === 'function') openAddToCalendarModal(); else if(window.openAddToCalendarModal) window.openAddToCalendarModal(); } },
        { icon: "💰", label: "Ver Precios", action: () => showPricesFlow() },
        { icon: "📍", label: "Ver Ubicación", action: () => showLocationFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  function showLocationFlowDirect() {
    const cfg = getSiteConfigSafe();
    const address = cfg.addressFull || "Casa de Cultura Neteotiloyan, Av. 16 de Septiembre s/n, Centro, San Martín de las Pirámides.";
    const maps = cfg.mapsUrl || "https://maps.google.com/?q=Casa+de+Cultura+Neteotiloyan";

    const html = `
      <p class="font-bold text-amber-300 mb-1">📍 Dónde estamos:</p>
      <p class="text-xs text-slate-200 mb-2">${escapeHtml(address)}</p>
      <a href="${escapeHtml(maps)}" target="_blank" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-amber-400/40 text-amber-300 text-xs font-bold">
        <span>🗺️</span> Abrir en Google Maps
      </a>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "🔥", label: "Apartar mi clase", primary: true, action: () => startLeadWizard() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  function showFaqFlowDirect() {
    const html = `
      <p class="font-bold text-amber-300 mb-1.5">👟 ¿Necesito pareja o experiencia?</p>
      <p class="text-xs text-slate-200 mb-1.5"><strong>¡No necesitas pareja!</strong> Más del 85% asisten solos y rotamos en clase.</p>
      <p class="text-xs text-slate-200"><strong>¿Principiante?</strong> Clases diseñadas con paciencia para personas que empiezan desde cero.</p>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "🎒", label: "Mochila del Alumno (Checklist)", action: () => scrollToMochilaCard() },
        { icon: "👫", label: "¿Tienes con quién venir? Invítalo/a", action: () => showInviteFriendFlow() },
        { icon: "🔥", label: "Probar mi primera clase", primary: true, action: () => startLeadWizard() },
        { icon: "💰", label: "Ver Precios", action: () => showPricesFlow() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  function showInviteFriendFlowDirect() {
    const html = `
      <p class="font-bold text-amber-300 mb-1.5">👫 Invitación a Pareja o Amigos</p>
      <p class="text-xs text-slate-200 mb-2">
        Abre el generador para enviar una invitación personalizada por WhatsApp a tu pareja, amigo/a o familiar con un solo toque.
      </p>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "📲", label: "Abrir Invitación WhatsApp", primary: true, action: () => {
          if (typeof window.openInviteFriendModal === 'function') {
            window.openInviteFriendModal();
          }
        }},
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  function showMochilaFlowDirect() {
    const html = `
      <p class="font-bold text-amber-300 mb-1.5">🎒 Tu Mochila Salsera:</p>
      <p class="text-xs text-slate-200 leading-relaxed mb-2">
        Lleva tus 5 esenciales: calzado de suela lisa, ropa cómoda y fresca, botella de agua, toallita quita-sudor y tu pase o registro de asistencia.
      </p>
    `;

    botReply(html, true, () => {
      renderOptions([
        { icon: "🎒", label: "Ver Checklist Interactivo", primary: true, action: () => scrollToMochilaCard() },
        { icon: "🔥", label: "Apartar mi lugar", action: () => startLeadWizard() },
        { icon: "↩️", label: "Menú Principal", action: () => showMainMenuOptions() }
      ]);
    });
  }

  // Utilidad de escape seguro HTML
  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Interfaz pública
  window.RitmoChatbot = {
    open: () => toggleChatWindow(true),
    close: () => toggleChatWindow(false),
    toggle: () => toggleChatWindow(),
    isEnabled: isChatbotEnabled
  };

  // Inicialización automática
  function onReady() {
    injectChatbotDOM();
    try {
      const url = window.location.href;
      if (url.includes("chat=horarios") || url.includes("#chat-horarios")) {
        setTimeout(() => {
          toggleChatWindow(true);
          showScheduleFlowDirect();
        }, 400);
      } else if (url.includes("chat=open") || url.includes("#chat")) {
        setTimeout(() => {
          toggleChatWindow(true);
        }, 400);
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
