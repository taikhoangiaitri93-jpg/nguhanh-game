window.GameSound = (function () {
  let ctx = null;

  function ensureCtx() {
    if (!window.gameState || window.gameState.soundEnabled === false) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!ctx) {
      ctx = new AudioContextClass();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ freq = 440, endFreq = null, duration = 0.12, type = 'sine', gain = 0.08, delay = 0 }) {
    const audioCtx = ensureCtx();
    if (!audioCtx) return;

    const startTime = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);
    }

    g.gain.setValueAtTime(0.001, startTime);
    g.gain.linearRampToValueAtTime(gain, startTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(g);
    g.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  return {
    click() {
      playTone({ freq: 620, endFreq: 780, duration: 0.05, type: 'triangle', gain: 0.04 });
    },
    hit(isCrit = false) {
      if (isCrit) {
        playTone({ freq: 880, endFreq: 240, duration: 0.14, type: 'sawtooth', gain: 0.07 });
        playTone({ freq: 1180, endFreq: 520, duration: 0.1, type: 'triangle', gain: 0.05, delay: 0.02 });
      } else {
        playTone({ freq: 340, endFreq: 150, duration: 0.08, type: 'square', gain: 0.035 });
      }
    },
    skillCast(elem = 'hoa') {
      const map = {
        hoa: 520,
        thuy: 420,
        moc: 480,
        kim: 740,
        tho: 260
      };
      const base = map[elem] || 460;
      playTone({ freq: base, endFreq: base * 1.45, duration: 0.13, type: 'triangle', gain: 0.055 });
    },
    bossDrop() {
      playTone({ freq: 587.33, duration: 0.11, type: 'triangle', gain: 0.07, delay: 0 });
      playTone({ freq: 783.99, duration: 0.12, type: 'triangle', gain: 0.07, delay: 0.09 });
      playTone({ freq: 1046.5, duration: 0.2, type: 'sine', gain: 0.08, delay: 0.18 });
    },
    evolve() {
      playTone({ freq: 440, duration: 0.1, type: 'sine', gain: 0.06, delay: 0 });
      playTone({ freq: 659.25, duration: 0.12, type: 'sine', gain: 0.06, delay: 0.08 });
      playTone({ freq: 880, duration: 0.22, type: 'triangle', gain: 0.075, delay: 0.16 });
    },
    hurt() {
      playTone({ freq: 185, endFreq: 85, duration: 0.14, type: 'sawtooth', gain: 0.06 });
    }
  };
})();
