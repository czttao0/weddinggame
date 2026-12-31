window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        ctx = new AudioCtx();
      } catch (e) {
        return null;
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type, gainVal, delay) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + (delay || 0);
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.06, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  WG.AUDIO = {
    isMuted() {
      return muted;
    },
    setMuted(val) {
      muted = Boolean(val);
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    click() {
      tone(520, 0.06, 'sine', 0.04, 0);
    },
    choice() {
      tone(440, 0.08, 'triangle', 0.05, 0);
      tone(587.33, 0.1, 'triangle', 0.05, 0.05);
    },
    statUp() {
      tone(523.25, 0.09, 'sine', 0.045, 0);
      tone(659.25, 0.12, 'sine', 0.045, 0.06);
    },
    statDown() {
      tone(349.23, 0.1, 'triangle', 0.05, 0);
      tone(277.18, 0.14, 'triangle', 0.045, 0.07);
    },
    unlock() {
      tone(523.25, 0.14, 'sine', 0.06, 0);
      tone(659.25, 0.14, 'sine', 0.06, 0.08);
      tone(783.99, 0.18, 'sine', 0.06, 0.16);
      tone(1046.5, 0.28, 'sine', 0.065, 0.24);
    },
    ending() {
      tone(261.63, 0.45, 'sine', 0.045, 0);
      tone(329.63, 0.45, 'sine', 0.045, 0.08);
      tone(392.0, 0.5, 'sine', 0.045, 0.16);
      tone(523.25, 0.65, 'sine', 0.05, 0.25);
    }
  };
})(window.WeddingGame);
