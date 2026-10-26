/**
 * Ritmo Salsero - Reproductor Interactivo y Metrónomo Rítmico Visual ("Prueba tu Ritmo")
 * Sintetizador Web Audio API puro (sin dependencias externas ni latencia)
 * Genera Clave Cubana, Conga, Güiro y Guía de Conteo para Salsa Cubana, Salsa en Línea y Cumbia.
 */

(function () {
  "use strict";

  let audioCtx = null;
  let isPlaying = false;
  let currentRhythm = "salsa_cubana"; // salsa_cubana | salsa_linea | cumbia
  let bpm = 180; // 8-count BPM (cada pulso es una corchea en salsa, compás de 8 tiempos)
  let currentBeat = 0; // 0 to 7 (corresponde a los tiempos 1 a 8)
  let timerId = null;
  let isMuted = false;

  const RHYTHM_CONFIGS = {
    salsa_cubana: {
      name: "Salsa Cubana (Casino)",
      defaultBpm: 180,
      description: "Cadencia caribeña, conteo de 8 tiempos con clave de Son y golpe de conga en tumbao.",
      steps: [
        { beat: 1, label: "1", type: "step", foot: "Pie Izquierdo", action: "Atrás / Lado (Apertura con cadencia)" },
        { beat: 2, label: "2", type: "step", foot: "Pie Derecho", action: "Pisa en su lugar" },
        { beat: 3, label: "3", type: "step", foot: "Pie Izquierdo", action: "Regresa al centro" },
        { beat: 4, label: "4", type: "pause", foot: "Pausa", action: "Transfiere peso con cadencia" },
        { beat: 5, label: "5", type: "step", foot: "Pie Derecho", action: "Atrás / Lado (Apertura contraria)" },
        { beat: 6, label: "6", type: "step", foot: "Pie Izquierdo", action: "Pisa en su lugar" },
        { beat: 7, label: "7", type: "step", foot: "Pie Derecho", action: "Regresa al centro" },
        { beat: 8, label: "8", type: "pause", foot: "Pausa", action: "Preparación para el siguiente compás" }
      ],
      sounds: {
        // En cada tiempo: [clave, congaOpen, congaSlap, bellAccent]
        0: { bell: true, clave: true, congaSlap: true }, // Beat 1
        1: { clave: false, congaSlap: false },            // Beat 2
        2: { clave: true, congaOpen: true },             // Beat 3
        3: { pause: true },                              // Beat 4
        4: { bell: false, clave: true, congaSlap: true },// Beat 5
        5: { clave: false, congaSlap: false },            // Beat 6
        6: { clave: true, congaOpen: true },             // Beat 7
        7: { pause: true }                               // Beat 8
      }
    },
    salsa_linea: {
      name: "Salsa en Línea (On 1)",
      defaultBpm: 184,
      description: "Marcación estricta en línea recta. Quiebre adelante en 1 y quiebre atrás en 5.",
      steps: [
        { beat: 1, label: "1", type: "step", foot: "Pie Izquierdo", action: "¡Adelante! (Quiebre fuerte On 1)" },
        { beat: 2, label: "2", type: "step", foot: "Pie Derecho", action: "Pisa en su lugar (transfiere peso)" },
        { beat: 3, label: "3", type: "step", foot: "Pie Izquierdo", action: "Regresa al centro / posición base" },
        { beat: 4, label: "4", type: "pause", foot: "Pausa", action: "Pausa y equilibrio en centro" },
        { beat: 5, label: "5", type: "step", foot: "Pie Derecho", action: "¡Atrás! (Quiebre fuerte On 5)" },
        { beat: 6, label: "6", type: "step", foot: "Pie Izquierdo", action: "Pisa en su lugar (transfiere peso)" },
        { beat: 7, label: "7", type: "step", foot: "Pie Derecho", action: "Regresa al centro / posición base" },
        { beat: 8, label: "8", type: "pause", foot: "Pausa", action: "Pausa y equilibrio en centro" }
      ],
      sounds: {
        0: { bell: true, clave: true, kick: true },      // Beat 1
        1: { clave: true },                              // Beat 2
        2: { clave: true, congaOpen: true },             // Beat 3
        3: { pause: true },                              // Beat 4
        4: { bell: true, clave: true, kick: true },      // Beat 5
        5: { clave: true },                              // Beat 6
        6: { clave: true, congaOpen: true },             // Beat 7
        7: { pause: true }                               // Beat 8
      }
    },
    cumbia: {
      name: "Cumbia Tradicional / Sonidera",
      defaultBpm: 104,
      description: "Paso cruzado atrás con muelleo continuo, repique de güiro (chi-cu-chí) y tambora.",
      steps: [
        { beat: 1, label: "1", type: "step", foot: "Pie Derecho", action: "Atrás en diagonal cruzada" },
        { beat: 2, label: "2", type: "step", foot: "Pie Izquierdo", action: "Pisa en el lugar con muelleo" },
        { beat: 3, label: "3", type: "step", foot: "Pie Derecho", action: "Regresa al centro" },
        { beat: 4, label: "4", type: "pause", foot: "Muelleo", action: "Cadencia de cadera continua" },
        { beat: 5, label: "5", type: "step", foot: "Pie Izquierdo", action: "Atrás en diagonal cruzada" },
        { beat: 6, label: "6", type: "step", foot: "Pie Derecho", action: "Pisa en el lugar con muelleo" },
        { beat: 7, label: "7", type: "step", foot: "Pie Izquierdo", action: "Regresa al centro" },
        { beat: 8, label: "8", type: "pause", foot: "Muelleo", action: "Cadencia de cadera continua" }
      ],
      sounds: {
        0: { guiroLong: true, kick: true, bell: true },  // Beat 1
        1: { guiroShort: true },                         // Beat 2
        2: { guiroLong: true, congaOpen: true },         // Beat 3
        3: { guiroShort: true },                         // Beat 4
        4: { guiroLong: true, kick: true },              // Beat 5
        5: { guiroShort: true },                         // Beat 6
        6: { guiroLong: true, congaOpen: true },         // Beat 7
        7: { guiroShort: true }                          // Beat 8
      }
    }
  };

  // Inicializar Web Audio Context
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Generadores de Sonido Sintetizados (Web Audio API)
  function playWoodBlock(ctx, time, freq, duration, gainValue) {
    if (isMuted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, time);
    filter.Q.setValueAtTime(12, time);

    gain.gain.setValueAtTime(gainValue || 0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }

  function playCongaTone(ctx, time, isSlap) {
    if (isMuted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    if (isSlap) {
      osc.frequency.setValueAtTime(320, time);
      osc.frequency.exponentialRampToValueAtTime(140, time + 0.06);
      gain.gain.setValueAtTime(0.5, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.07);
    } else {
      osc.frequency.setValueAtTime(220, time);
      osc.frequency.exponentialRampToValueAtTime(110, time + 0.15);
      gain.gain.setValueAtTime(0.45, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + (isSlap ? 0.08 : 0.18));
  }

  function playKickTone(ctx, time) {
    if (isMuted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(120, time);
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.12);

    gain.gain.setValueAtTime(0.5, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.14);
  }

  function playGuiroScratch(ctx, time, isLong) {
    if (isMuted) return;
    const dur = isLong ? 0.09 : 0.045;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2400, time);
    filter.Q.setValueAtTime(4, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(time);
    noise.stop(time + dur);
  }

  // Tocar sonidos correspondientes al tiempo actual
  function triggerBeatAudio(beatIndex) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const cfg = RHYTHM_CONFIGS[currentRhythm];
    const snd = cfg.sounds[beatIndex] || {};

    if (snd.bell) {
      // Campanilla de acento en el tiempo 1 o 5
      playWoodBlock(ctx, now, 1200, 0.08, 0.6);
    } else if (snd.clave) {
      playWoodBlock(ctx, now, 850, 0.05, 0.4);
    }

    if (snd.congaSlap) {
      playCongaTone(ctx, now, true);
    } else if (snd.congaOpen) {
      playCongaTone(ctx, now, false);
    }

    if (snd.kick) {
      playKickTone(ctx, now);
    }

    if (snd.guiroLong) {
      playGuiroScratch(ctx, now, true);
    } else if (snd.guiroShort) {
      playGuiroScratch(ctx, now, false);
    }
  }

  // Actualizar la interfaz visual del metrónomo
  function updateVisuals(beatIndex) {
    const cfg = RHYTHM_CONFIGS[currentRhythm];
    const step = cfg.steps[beatIndex];

    // 1. Actualizar luces LED (1 a 8)
    for (let i = 0; i < 8; i++) {
      const led = document.getElementById(`beat-led-${i + 1}`);
      const numSpan = document.getElementById(`beat-num-${i + 1}`);
      if (!led) continue;

      if (i === beatIndex) {
        if (i === 3 || i === 7) {
          // Pausas (4 y 8)
          led.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-bold text-xs sm:text-sm bg-slate-700/80 border-2 border-slate-400 text-slate-100 shadow-[0_0_15px_rgba(148,163,184,0.4)] scale-110 transition-transform duration-75";
        } else if (i === 0 || i === 4) {
          // Acentos fuertes (1 y 5)
          led.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-bold text-xs sm:text-sm bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-white text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.7)] scale-110 transition-transform duration-75";
        } else {
          // Tiempos regulares (2, 3, 6, 7)
          led.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-bold text-xs sm:text-sm bg-amber-500/30 border-2 border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.4)] scale-105 transition-transform duration-75";
        }
      } else {
        if (i === 3 || i === 7) {
          led.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-semibold text-xs sm:text-sm bg-slate-900/60 border border-slate-800 text-slate-500 transition-all duration-150";
        } else {
          led.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-semibold text-xs sm:text-sm bg-slate-900/60 border border-white/[0.08] text-slate-400 transition-all duration-150";
        }
      }
    }

    // 2. Actualizar Tarjeta de Acción / Paso
    const cardStepNum = document.getElementById("rhythm-step-number");
    const cardFoot = document.getElementById("rhythm-step-foot");
    const cardAction = document.getElementById("rhythm-step-action");
    const cardTypeBadge = document.getElementById("rhythm-step-badge");

    if (cardStepNum && cardFoot && cardAction) {
      cardStepNum.textContent = `Tiempo ${step.beat}`;
      cardFoot.textContent = step.foot;
      cardAction.textContent = step.action;

      if (step.type === "pause") {
        cardTypeBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700";
        cardTypeBadge.textContent = "Pausa / Transferencia";
      } else if (step.beat === 1 || step.beat === 5) {
        cardTypeBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40";
        cardTypeBadge.textContent = "¡Acento Principal!";
      } else {
        cardTypeBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/[0.06] text-slate-300 border border-white/[0.1]";
        cardTypeBadge.textContent = "Paso de Base";
      }
    }
  }

  // Ciclo del Metrónomo (Tick)
  function tick() {
    triggerBeatAudio(currentBeat);
    updateVisuals(currentBeat);

    currentBeat = (currentBeat + 1) % 8;

    // Calcular duración del intervalo en ms basado en BPM
    // bpm en conteo de 8 tiempos: 60,000 / bpm ms por tiempo
    const intervalMs = (60 / bpm) * 1000;
    timerId = setTimeout(tick, intervalMs);
  }

  // Controles de Reproducción
  function start() {
    getAudioContext();
    if (isPlaying) return;
    isPlaying = true;
    currentBeat = 0;
    updatePlayButton(true);
    tick();
  }

  function stop() {
    if (!isPlaying) return;
    isPlaying = false;
    clearTimeout(timerId);
    timerId = null;
    updatePlayButton(false);
    resetVisuals();
  }

  function toggle() {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  }

  function updatePlayButton(running) {
    const btn = document.getElementById("rhythm-play-toggle-btn");
    const btnText = document.getElementById("rhythm-play-btn-text");
    const btnIcon = document.getElementById("rhythm-play-btn-icon");

    if (btn && btnText && btnIcon) {
      if (running) {
        btn.classList.remove("bg-gradient-to-r", "from-amber-400", "to-amber-500", "text-slate-950");
        btn.classList.add("bg-rose-500/20", "text-rose-300", "border-rose-500/40");
        btnText.textContent = "Detener Conteo";
        btnIcon.textContent = "⏸️";
      } else {
        btn.classList.remove("bg-rose-500/20", "text-rose-300", "border-rose-500/40");
        btn.classList.add("bg-gradient-to-r", "from-amber-400", "to-amber-500", "text-slate-950");
        btnText.textContent = "Iniciar Conteo y Ritmo";
        btnIcon.textContent = "▶️";
      }
    }
  }

  function resetVisuals() {
    for (let i = 0; i < 8; i++) {
      const led = document.getElementById(`beat-led-${i + 1}`);
      if (!led) continue;
      if (i === 3 || i === 7) {
        led.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-semibold text-xs sm:text-sm bg-slate-900/60 border border-slate-800 text-slate-500";
      } else {
        led.className = "w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-semibold text-xs sm:text-sm bg-slate-900/60 border border-white/[0.08] text-slate-400";
      }
    }

    const cardStepNum = document.getElementById("rhythm-step-number");
    const cardFoot = document.getElementById("rhythm-step-foot");
    const cardAction = document.getElementById("rhythm-step-action");
    if (cardStepNum && cardFoot && cardAction) {
      cardStepNum.textContent = "Listo para iniciar";
      cardFoot.textContent = "Presiona 'Iniciar Conteo'";
      cardAction.textContent = "Escucha la clave, el golpe de conga y visualiza la pisada en cada número.";
    }
  }

  function setRhythm(rhythmKey) {
    if (!RHYTHM_CONFIGS[rhythmKey]) return;
    currentRhythm = rhythmKey;
    const cfg = RHYTHM_CONFIGS[rhythmKey];
    setBpm(cfg.defaultBpm);

    // Actualizar botones de selector
    ["salsa_cubana", "salsa_linea", "cumbia"].forEach(key => {
      const btn = document.getElementById(`rhythm-tab-${key}`);
      if (btn) {
        if (key === rhythmKey) {
          btn.className = "px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40 shadow-sm transition-all";
        } else {
          btn.className = "px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white bg-slate-900/50 border border-white/[0.06] hover:bg-white/[0.04] transition-all";
        }
      }
    });

    const descEl = document.getElementById("rhythm-selected-desc");
    if (descEl) descEl.textContent = cfg.description;

    if (isPlaying) {
      currentBeat = 0;
    } else {
      resetVisuals();
    }
  }

  function setBpm(newBpm) {
    bpm = Math.max(80, Math.min(240, parseInt(newBpm, 10) || 180));
    const bpmSlider = document.getElementById("rhythm-bpm-slider");
    const bpmDisplay = document.getElementById("rhythm-bpm-display");
    if (bpmSlider) bpmSlider.value = bpm;
    if (bpmDisplay) bpmDisplay.textContent = `${bpm} BPM`;
  }

  function toggleMute() {
    isMuted = !isMuted;
    const muteBtn = document.getElementById("rhythm-mute-btn");
    if (muteBtn) {
      muteBtn.textContent = isMuted ? "🔇 Silenciado" : "🔊 Audio Activo";
      muteBtn.className = isMuted
        ? "px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-500/20 text-rose-300 border border-rose-500/30 transition-all"
        : "px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.06] text-slate-300 border border-white/[0.1] hover:bg-white/[0.1] transition-all";
    }
  }

  // Exponer API global
  window.RitmoAudioPlayer = {
    start: start,
    stop: stop,
    toggle: toggle,
    setRhythm: setRhythm,
    setBpm: setBpm,
    toggleMute: toggleMute,
    isPlaying: function () { return isPlaying; }
  };

  // Inicialización de Eventos DOM
  function initDOM() {
    const playBtn = document.getElementById("rhythm-play-toggle-btn");
    if (playBtn) {
      playBtn.addEventListener("click", toggle);
    }

    const bpmSlider = document.getElementById("rhythm-bpm-slider");
    if (bpmSlider) {
      bpmSlider.addEventListener("input", function (e) {
        setBpm(e.target.value);
      });
    }

    const muteBtn = document.getElementById("rhythm-mute-btn");
    if (muteBtn) {
      muteBtn.addEventListener("click", toggleMute);
    }

    // Presets de tempo
    const presetSlow = document.getElementById("rhythm-preset-slow");
    if (presetSlow) presetSlow.addEventListener("click", () => setBpm(150));

    const presetNorm = document.getElementById("rhythm-preset-norm");
    if (presetNorm) presetNorm.addEventListener("click", () => {
      const cfg = RHYTHM_CONFIGS[currentRhythm];
      setBpm(cfg.defaultBpm);
    });

    const presetFast = document.getElementById("rhythm-preset-fast");
    if (presetFast) presetFast.addEventListener("click", () => setBpm(205));

    // Tabs de ritmos
    ["salsa_cubana", "salsa_linea", "cumbia"].forEach(key => {
      const btn = document.getElementById(`rhythm-tab-${key}`);
      if (btn) {
        btn.addEventListener("click", () => setRhythm(key));
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDOM);
  } else {
    initDOM();
  }
})();
