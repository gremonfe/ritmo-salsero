/**
 * RITMO SALSERO - GENERADOR DE PASE DIGITAL VIP DE PRIMERA CLASE
 * Permite emitir un ticket digital personalizado con folio único,
 * visualizarlo en un modal interactivo de lujo y descargarlo como imagen HD (PNG)
 * para compartir o guardar en el celular.
 */

(function () {
  "use strict";

  let currentPassData = null;

  // Generar folio único aleatorio tipo RS-2026-4821
  function generateFolio() {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return "RS-2026-" + randomNum;
  }

  // Inyectar el contenedor del modal si no existe
  function injectModalDOM() {
    if (document.getElementById("ritmo-pass-modal")) return;

    const modal = document.createElement("div");
    modal.id = "ritmo-pass-modal";
    modal.className = "fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md opacity-0 pointer-events-none transition-all duration-300 select-none font-sans";
    modal.style.display = "none";
    modal.style.zIndex = "99999";

    modal.innerHTML = `
      <div id="ritmo-pass-card-container" class="relative max-w-sm w-full transform scale-95 transition-all duration-300">
        <!-- Botón cerrar flotante -->
        <button type="button" id="ritmo-pass-close-btn" class="absolute -top-3 -right-3 z-20 w-8 h-8 rounded-full bg-slate-900 border border-amber-400/40 text-slate-300 hover:text-white flex items-center justify-center text-sm shadow-lg hover:scale-110 active:scale-95 transition-transform" title="Cerrar ventana">
          ✕
        </button>

        <!-- TARJETA TICKET VIP (Obsidian & Gold con muescas de boleto) -->
        <div class="relative rounded-3xl bg-gradient-to-b from-[#0B1028] via-[#070A1A] to-[#040612] border-2 border-amber-400/50 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden text-center">
          
          <!-- Marca de agua de fondo -->
          <div class="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <img src="./assets/logo_opcion_4_transparente.png" alt="Watermark" class="w-64 h-64 object-contain">
          </div>

          <!-- Cabecera del Boleto -->
          <div class="flex items-center justify-between border-b border-amber-500/20 pb-3 mb-3">
            <div class="flex items-center gap-2 text-left">
              <img src="./assets/logo_opcion_4_transparente.png" alt="Logo" class="w-7 h-7 object-contain filter drop-shadow">
              <div>
                <h4 class="text-[11px] font-bold text-amber-300 uppercase tracking-widest font-serif-title">RITMO SALSERO</h4>
                <p class="text-[9px] text-slate-400">San Martín de las Pirámides</p>
              </div>
            </div>
            <div class="text-right">
              <span class="inline-block px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold tracking-wider">
                PASE VIP
              </span>
              <p id="ritmo-pass-folio-text" class="text-[10px] font-mono text-slate-400 mt-0.5">FOLIO: RS-2026-0000</p>
            </div>
          </div>

          <!-- Título y Nombre del Portador -->
          <div class="my-3 space-y-1">
            <p class="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Pase de Primera Clase para</p>
            <h3 id="ritmo-pass-name-text" class="text-xl sm:text-2xl font-serif-title font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 truncate">
              Futuro Bailarín
            </h3>
            <p class="text-[11px] text-emerald-400 font-medium">✓ Válido para tu sesión muestra</p>
          </div>

          <!-- Ficha de Detalles -->
          <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-amber-500/20 text-left space-y-2 text-xs my-3 relative">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <span class="text-[10px] text-slate-400 uppercase font-semibold block">Ritmo</span>
                <span id="ritmo-pass-ritmo-text" class="font-bold text-white text-xs truncate block">Salsa Cubana</span>
              </div>
              <div>
                <span class="text-[10px] text-slate-400 uppercase font-semibold block">Nivel</span>
                <span id="ritmo-pass-nivel-text" class="font-bold text-amber-300 text-xs truncate block">Principiante (Desde cero)</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
              <div>
                <span class="text-[10px] text-slate-400 uppercase font-semibold block">Modalidad</span>
                <span id="ritmo-pass-asistencia-text" class="font-bold text-white text-xs truncate block">Individual</span>
              </div>
              <div>
                <span class="text-[10px] text-slate-400 uppercase font-semibold block">Profesor</span>
                <span class="font-bold text-slate-200 text-xs block">Manuel Gonzales</span>
              </div>
            </div>

            <div class="pt-1 border-t border-slate-800">
              <span class="text-[10px] text-slate-400 uppercase font-semibold block">Sede Oficial</span>
              <span class="font-medium text-slate-300 text-[11px] block">🏛️ Casa de Cultura Neteotiloyan • Teotihuacán</span>
            </div>
          </div>

          <!-- Línea punteada de corte con muescas circulares laterales -->
          <div class="relative my-4 flex items-center justify-between">
            <div class="w-4 h-8 bg-slate-950 rounded-r-full -ml-6 border-r border-y border-amber-500/40"></div>
            <div class="flex-1 border-b-2 border-dashed border-amber-400/40 mx-2"></div>
            <div class="w-4 h-8 bg-slate-950 rounded-l-full -mr-6 border-l border-y border-amber-500/40"></div>
          </div>

          <!-- Pie del ticket con código de barras simulado -->
          <div class="space-y-1.5 text-center">
            <p class="text-[10px] text-slate-400">Presenta este pase por WhatsApp para apartar tu lugar</p>
            <div class="h-6 mx-auto flex items-center justify-center gap-0.5 opacity-60">
              <span class="w-1 h-full bg-amber-400"></span>
              <span class="w-0.5 h-full bg-amber-400"></span>
              <span class="w-1.5 h-full bg-amber-400"></span>
              <span class="w-0.5 h-full bg-amber-400"></span>
              <span class="w-2 h-full bg-amber-400"></span>
              <span class="w-0.5 h-full bg-amber-400"></span>
              <span class="w-1 h-full bg-amber-400"></span>
              <span class="w-2 h-full bg-amber-400"></span>
              <span class="w-0.5 h-full bg-amber-400"></span>
              <span class="w-1.5 h-full bg-amber-400"></span>
              <span class="w-1 h-full bg-amber-400"></span>
              <span class="w-2 h-full bg-amber-400"></span>
              <span class="w-0.5 h-full bg-amber-400"></span>
            </div>
          </div>

          <!-- Botones de Acción -->
          <div class="mt-4 pt-3 border-t border-slate-800 space-y-2">
            <a id="ritmo-pass-wa-btn" href="#" target="_blank" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span>📲 Enviar Pase a Manuel por WhatsApp</span>
            </a>

            <button type="button" id="ritmo-pass-download-btn" class="w-full py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 hover:border-amber-400 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
              <span>📥</span>
              <span id="ritmo-pass-download-btn-text">Descargar Pase como Imagen (.png)</span>
            </button>
          </div>

        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Eventos
    const closeBtn = document.getElementById("ritmo-pass-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closePassModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closePassModal();
    });

    const downloadBtn = document.getElementById("ritmo-pass-download-btn");
    if (downloadBtn) {
      downloadBtn.addEventListener("click", () => {
        if (currentPassData) downloadPassAsPNG(currentPassData);
      });
    }
  }

  // Abrir el modal con datos
  function openPassModal(data = {}) {
    injectModalDOM();

    const folio = data.folio || generateFolio();
    const name = (data.name && data.name.trim()) ? data.name.trim() : "Futuro Bailarín";
    const ritmo = data.ritmo || "Salsa Cubana";
    const nivel = data.nivel || "Principiante desde cero";
    const asistencia = data.asistencia || "Individual";

    currentPassData = { folio, name, ritmo, nivel, asistencia };

    // Actualizar elementos en el DOM
    const folioEl = document.getElementById("ritmo-pass-folio-text");
    const nameEl = document.getElementById("ritmo-pass-name-text");
    const ritmoEl = document.getElementById("ritmo-pass-ritmo-text");
    const nivelEl = document.getElementById("ritmo-pass-nivel-text");
    const asistenciaEl = document.getElementById("ritmo-pass-asistencia-text");
    const waBtn = document.getElementById("ritmo-pass-wa-btn");

    if (folioEl) folioEl.textContent = "FOLIO: " + folio;
    if (nameEl) nameEl.textContent = name;
    if (ritmoEl) ritmoEl.textContent = ritmo;
    if (nivelEl) nivelEl.textContent = nivel;
    if (asistenciaEl) asistenciaEl.textContent = asistencia;

    // Generar enlace WhatsApp con Folio
    if (waBtn) {
      const cfg = (typeof window.SITE_CONFIG === "object" && window.SITE_CONFIG) ? window.SITE_CONFIG : {};
      const phone = (cfg.whatsappNumber || "525512345678").replace(/[^0-9]/g, "");
      const msg = `¡Hola Manuel! Generé mi Pase Digital VIP en la página web (Folio: *${folio}*):\n• Nombre: *${name}*\n• Ritmo de interés: *${ritmo}*\n• Nivel: *${nivel}*\n• Asistencia: *${asistencia}*\n¿Cuándo puedo asistir a Casa de Cultura para mi primera clase? ¡Gracias!`;
      waBtn.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    }

    // Mostrar modal con animación
    const modal = document.getElementById("ritmo-pass-modal");
    const card = document.getElementById("ritmo-pass-card-container");
    if (modal && card) {
      modal.style.display = "flex";
      void modal.offsetWidth;
      modal.classList.remove("opacity-0", "pointer-events-none");
      modal.classList.add("opacity-100", "pointer-events-auto");
      card.classList.remove("scale-95");
      card.classList.add("scale-100");
    }

    if (window.RitmoAnalytics && typeof window.RitmoAnalytics.trackEvent === "function") {
      window.RitmoAnalytics.trackEvent("pass_opened");
    }
  }

  function closePassModal() {
    const modal = document.getElementById("ritmo-pass-modal");
    const card = document.getElementById("ritmo-pass-card-container");
    if (modal && card) {
      modal.classList.remove("opacity-100", "pointer-events-auto");
      modal.classList.add("opacity-0", "pointer-events-none");
      card.classList.remove("scale-100");
      card.classList.add("scale-95");
      setTimeout(() => {
        modal.style.display = "none";
      }, 300);
    }
  }

  // Generador de imagen en HTML5 Canvas de alta resolución (800x1200 px)
  function downloadPassAsPNG(data) {
    const downloadBtnText = document.getElementById("ritmo-pass-download-btn-text");
    if (downloadBtnText) downloadBtnText.textContent = "⏳ Generando imagen...";

    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 1200;
    const ctx = canvas.getContext("2d");

    // 1. Fondo Oscuro Obsidian con degradado radial
    const grad = ctx.createRadialGradient(400, 600, 50, 400, 600, 650);
    grad.addColorStop(0, "#0E1535");
    grad.addColorStop(0.6, "#070B1C");
    grad.addColorStop(1, "#03040A");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 1200);

    // 2. Marco exterior dorado
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, 740, 1140);

    ctx.strokeStyle = "rgba(212, 175, 55, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(40, 40, 720, 1120);

    // Esquinas decorativas doradas
    function drawCorner(x, y, flipX, flipY) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flipX, flipY);
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 25);
      ctx.lineTo(0, 0);
      ctx.lineTo(25, 0);
      ctx.stroke();
      ctx.restore();
    }
    drawCorner(48, 48, 1, 1);
    drawCorner(752, 48, -1, 1);
    drawCorner(48, 1152, 1, -1);
    drawCorner(752, 1152, -1, -1);

    // 3. Muescas laterales de boleto (cutouts)
    ctx.save();
    ctx.fillStyle = "#03040A";
    ctx.beginPath();
    ctx.arc(30, 840, 36, -Math.PI / 2, Math.PI / 2, false);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(770, 840, 36, Math.PI / 2, -Math.PI / 2, false);
    ctx.fill();

    // Línea punteada de corte
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(70, 840);
    ctx.lineTo(730, 840);
    ctx.stroke();
    ctx.restore();

    // 4. Cargar y dibujar el logotipo
    const logoImg = new Image();
    logoImg.crossOrigin = "anonymous";
    logoImg.onload = () => {
      // Dibujar logo centrado
      ctx.drawImage(logoImg, 340, 70, 120, 120);
      finishDrawing();
    };
    logoImg.onerror = () => {
      // Continuar si falla el logo
      finishDrawing();
    };
    logoImg.src = "./assets/logo_opcion_4_transparente.png";

    function finishDrawing() {
      // Tipografía y textos
      ctx.textAlign = "center";

      // Encabezado
      ctx.fillStyle = "#D4AF37";
      ctx.font = "bold 24px 'Cinzel', serif, Georgia";
      ctx.fillText("RITMO SALSERO", 400, 225);

      ctx.fillStyle = "#94A3B8";
      ctx.font = "14px 'Montserrat', sans-serif";
      ctx.fillText("ESCUELA DE SALSA & CUMBIA • SAN MARTÍN DE LAS PIRÁMIDES", 400, 250);

      // Badge VIP
      ctx.fillStyle = "rgba(212, 175, 55, 0.15)";
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(280, 275, 240, 36, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FDE68A";
      ctx.font = "bold 15px 'Montserrat', sans-serif";
      ctx.fillText("★ PASE DIGITAL VIP ★", 400, 299);

      // Folio
      ctx.fillStyle = "#64748B";
      ctx.font = "bold 13px 'Courier New', monospace";
      ctx.fillText(`FOLIO: ${data.folio}`, 400, 340);

      // Línea divisoria
      ctx.strokeStyle = "rgba(212, 175, 55, 0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(100, 360);
      ctx.lineTo(700, 360);
      ctx.stroke();

      // Nombre del Portador
      ctx.fillStyle = "#94A3B8";
      ctx.font = "13px 'Montserrat', sans-serif";
      ctx.fillText("PASE VÁLIDO PARA", 400, 395);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 34px 'Cinzel', serif, Georgia";
      ctx.fillText(data.name.toUpperCase(), 400, 440);

      ctx.fillStyle = "#34D399";
      ctx.font = "bold 15px 'Montserrat', sans-serif";
      ctx.fillText("✓ Primera Sesión de Clase", 400, 475);

      // Cuadro de Detalles del Pase
      ctx.fillStyle = "rgba(10, 16, 40, 0.85)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(80, 510, 640, 290, 16);
      ctx.fill();
      ctx.stroke();

      // Filas de detalles
      function drawDetailRow(label, value, y, valColor = "#FFFFFF") {
        ctx.textAlign = "left";
        ctx.fillStyle = "#94A3B8";
        ctx.font = "bold 13px 'Montserrat', sans-serif";
        ctx.fillText(label.toUpperCase(), 110, y);

        ctx.textAlign = "right";
        ctx.fillStyle = valColor;
        ctx.font = "bold 16px 'Montserrat', sans-serif";
        ctx.fillText(value, 690, y);

        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(110, y + 16);
        ctx.lineTo(690, y + 16);
        ctx.stroke();
      }

      drawDetailRow("Ritmo de Interés:", data.ritmo, 555, "#FDE68A");
      drawDetailRow("Nivel de Experiencia:", data.nivel, 615, "#FDE68A");
      drawDetailRow("Modalidad:", data.asistencia, 675, "#FFFFFF");
      drawDetailRow("Director & Maestro:", "Manuel Gonzales", 735, "#FFFFFF");

      ctx.textAlign = "center";
      ctx.fillStyle = "#CBD5E1";
      ctx.font = "13px 'Montserrat', sans-serif";
      ctx.fillText("🏛️ Sede: Casa de Cultura Neteotiloyan • Teotihuacán", 400, 785);

      // Debajo de la línea punteada (Sección inferior)
      ctx.fillStyle = "#CBD5E1";
      ctx.font = "14px 'Montserrat', sans-serif";
      ctx.fillText("Presenta este pase por WhatsApp o al llegar a tu clase muestra.", 400, 895);

      // Código de barras decorativo
      const barY = 930;
      const barH = 50;
      const widths = [3, 2, 6, 2, 8, 2, 4, 3, 7, 2, 5, 2, 8, 3, 4, 2, 6, 3, 8, 2, 5, 3, 7, 2, 4, 3, 8];
      let barX = 210;
      ctx.fillStyle = "#D4AF37";
      for (const w of widths) {
        ctx.fillRect(barX, barY, w, barH);
        barX += w + 8;
      }

      // Pie del boleto
      ctx.fillStyle = "#64748B";
      ctx.font = "12px 'Courier New', monospace";
      ctx.fillText(`* ${data.folio} *`, 400, 1010);

      ctx.fillStyle = "#D4AF37";
      ctx.font = "bold 14px 'Cinzel', serif";
      ctx.fillText("RITMO SALSERO  •  PASIÓN POR EL BAILE SOCIAL", 400, 1070);

      ctx.fillStyle = "#64748B";
      ctx.font = "11px 'Montserrat', sans-serif";
      ctx.fillText("San Martín de las Pirámides, Estado de México  •  ritmo-salsero.web.app", 400, 1100);

      // Descargar el archivo PNG generado
      try {
        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.download = `Pase_RitmoSalsero_${data.folio}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (window.RitmoAnalytics && typeof window.RitmoAnalytics.trackEvent === "function") {
          window.RitmoAnalytics.trackEvent("pass_downloaded");
        }

        if (downloadBtnText) downloadBtnText.textContent = "✓ ¡Descargado!";
        setTimeout(() => {
          if (downloadBtnText) downloadBtnText.textContent = "Descargar Pase como Imagen (.png)";
        }, 3000);
      } catch (err) {
        console.error("Error al exportar canvas:", err);
        if (downloadBtnText) downloadBtnText.textContent = "Error al descargar";
      }
    }
  }

  // Interfaz global
  window.RitmoDigitalPass = {
    open: openPassModal,
    close: closePassModal,
    download: downloadPassAsPNG,
    generateFolio: generateFolio
  };

  // Inicializar modal al cargar
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectModalDOM);
  } else {
    injectModalDOM();
  }
})();
