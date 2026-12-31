window.WeddingGame = window.WeddingGame || {};

(function (WG) {
  'use strict';

  let ctx = null;
  let muted = false;
  let currentTrackId = null;
  let bgmAudio = null;
  let bgmTimer = null;

  const BGM_TRACKS = {
    ceremony_march: {
      src: 'assets/audio/ceremony_march.mp3',
      stepMs: 560,
      volume: 0.42,
      // Pachelbel's Canon-inspired warm progression (D - A - Bm - F#m - G - D - G - A)
      pattern: [
        { bass: 146.83, lead: 587.33, harm: 440.00 },
        { bass: null,   lead: 554.37, harm: 369.99 },
        { bass: 110.00, lead: 554.37, harm: 440.00 },
        { bass: null,   lead: 493.88, harm: 329.63 },
        { bass: 123.47, lead: 493.88, harm: 392.00 },
        { bass: null,   lead: 440.00, harm: 293.66 },
        { bass: 92.50,  lead: 440.00, harm: 369.99 },
        { bass: null,   lead: 369.99, harm: 277.18 },
        { bass: 98.00,  lead: 392.00, harm: 293.66 },
        { bass: null,   lead: 369.99, harm: 246.94 },
        { bass: 146.83, lead: 369.99, harm: 293.66 },
        { bass: null,   lead: 329.63, harm: 220.00 },
        { bass: 98.00,  lead: 392.00, harm: 293.66 },
        { bass: null,   lead: 440.00, harm: 329.63 },
        { bass: 110.00, lead: 440.00, harm: 369.99 },
        { bass: null,   lead: 493.88, harm: 329.63 }
      ]
    },
    banquet_intro: {
      src: 'assets/audio/banquet_intro.mp3',
      stepMs: 360,
      volume: 0.45,
      // Upbeat celebratory banquet entrance fanfare in C major
      pattern: [
        { bass: 130.81, lead: 523.25, harm: 392.00 },
        { bass: null,   lead: 523.25, harm: 329.63 },
        { bass: 130.81, lead: 659.25, harm: 392.00 },
        { bass: null,   lead: 783.99, harm: 523.25 },
        { bass: 174.61, lead: 698.46, harm: 440.00 },
        { bass: null,   lead: 659.25, harm: 440.00 },
        { bass: 196.00, lead: 587.33, harm: 392.00 },
        { bass: null,   lead: 659.25, harm: 493.88 },
        { bass: 130.81, lead: 783.99, harm: 523.25 },
        { bass: null,   lead: 659.25, harm: 392.00 },
        { bass: 174.61, lead: 698.46, harm: 440.00 },
        { bass: null,   lead: 587.33, harm: 349.23 },
        { bass: 196.00, lead: 523.25, harm: 392.00 },
        { bass: null,   lead: 587.33, harm: 392.00 },
        { bass: 130.81, lead: 523.25, harm: 392.00 },
        { bass: null,   lead: null,   harm: null   }
      ]
    }
  };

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

  function stopBgmResources() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    if (bgmAudio) {
      try {
        bgmAudio.pause();
        bgmAudio.currentTime = 0;
      } catch (e) {}
      bgmAudio = null;
    }
  }

  function startSynthBgm(trackId) {
    const track = BGM_TRACKS[trackId];
    if (!track || muted) return;
    stopBgmResources();
    let step = 0;
    const playStep = () => {
      if (muted || currentTrackId !== trackId) return;
      const note = track.pattern[step % track.pattern.length];
      step += 1;
      if (note.bass) {
        tone(note.bass, (track.stepMs * 1.9) / 1000, 'triangle', 0.032, 0);
      }
      if (note.harm) {
        tone(note.harm, (track.stepMs * 1.2) / 1000, 'sine', 0.024, 0);
      }
      if (note.lead) {
        tone(note.lead, (track.stepMs * 1.05) / 1000, trackId === 'banquet_intro' ? 'triangle' : 'sine', 0.04, 0);
      }
    };
    playStep();
    bgmTimer = setInterval(playStep, track.stepMs);
  }

  function startBgmPlayback(trackId) {
    const track = BGM_TRACKS[trackId];
    if (!track || muted) return;
    stopBgmResources();

    try {
      const el = new Audio(track.src);
      el.loop = true;
      el.volume = track.volume;
      bgmAudio = el;

      const fallback = () => {
        if (currentTrackId === trackId && bgmAudio === el && !muted) {
          startSynthBgm(trackId);
        }
      };
      el.addEventListener('error', fallback, { once: true });
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(fallback);
      }
    } catch (e) {
      startSynthBgm(trackId);
    }
  }

  WG.AUDIO = {
    isMuted() {
      return muted;
    },
    setMuted(val) {
      muted = Boolean(val);
      if (muted) {
        stopBgmResources();
      } else if (currentTrackId) {
        startBgmPlayback(currentTrackId);
      }
    },
    toggleMute() {
      this.setMuted(!muted);
      return muted;
    },
    playBgm(trackId) {
      if (!trackId || !BGM_TRACKS[trackId]) {
        this.stopBgm();
        return;
      }
      if (currentTrackId === trackId) {
        if (!muted && !bgmAudio && !bgmTimer) {
          startBgmPlayback(trackId);
        }
        return;
      }
      currentTrackId = trackId;
      if (!muted) {
        startBgmPlayback(trackId);
      }
    },
    stopBgm() {
      currentTrackId = null;
      stopBgmResources();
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
    },
    vibrate() {
      tone(110, 0.09, 'sawtooth', 0.025, 0);
      tone(105, 0.09, 'sawtooth', 0.02, 0.14);
    },
    knock() {
      [0, 0.16, 0.32].forEach((d) => {
        const audio = ensureCtx();
        if (!audio) return;
        const now = audio.currentTime + d;
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(165, now);
        osc.frequency.exponentialRampToValueAtTime(68, now + 0.065);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.11, now + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      });
    },
    shutter() {
      const audio = ensureCtx();
      if (!audio) return;
      [0, 0.055].forEach((d, idx) => {
        const len = Math.floor(audio.sampleRate * 0.032);
        const buf = audio.createBuffer(1, len, audio.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
        }
        const src = audio.createBufferSource();
        src.buffer = buf;
        const filter = audio.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = idx === 0 ? 1800 : 1200;
        const gain = audio.createGain();
        gain.gain.value = idx === 0 ? 0.16 : 0.1;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(audio.destination);
        src.start(audio.currentTime + d);
      });
    },
    clink() {
      tone(1980, 0.22, 'sine', 0.045, 0);
      tone(2940, 0.18, 'sine', 0.03, 0.01);
      tone(1620, 0.14, 'triangle', 0.02, 0.05);
    },
    cheer() {
      const audio = ensureCtx();
      if (!audio) return;
      const dur = 0.75;
      const len = Math.floor(audio.sampleRate * dur);
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.sin(Math.min(1, t / 0.15) * Math.PI * 0.5) * Math.pow(1 - t, 1.4);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = audio.createBufferSource();
      src.buffer = buf;
      const filter = audio.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 0.7;
      const gain = audio.createGain();
      gain.gain.value = 0.09;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      src.start(audio.currentTime);
      tone(523.25, 0.35, 'triangle', 0.03, 0.04);
      tone(659.25, 0.35, 'triangle', 0.028, 0.1);
      tone(783.99, 0.42, 'triangle', 0.03, 0.16);
    },
    wind() {
      const audio = ensureCtx();
      if (!audio) return;
      const dur = 0.9;
      const len = Math.floor(audio.sampleRate * dur);
      const buf = audio.createBuffer(1, len, audio.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.sin(t * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = audio.createBufferSource();
      src.buffer = buf;
      const filter = audio.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(320, audio.currentTime);
      filter.frequency.exponentialRampToValueAtTime(760, audio.currentTime + 0.42);
      filter.frequency.exponentialRampToValueAtTime(280, audio.currentTime + dur);
      filter.Q.value = 1.4;
      const gain = audio.createGain();
      gain.gain.value = 0.06;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      src.start(audio.currentTime);
    },
    coin() {
      tone(1320, 0.12, 'sine', 0.045, 0);
      tone(1760, 0.2, 'sine', 0.04, 0.06);
      tone(2093, 0.22, 'triangle', 0.025, 0.14);
    },
    heartbeat() {
      [0, 0.22].forEach((d, idx) => {
        const audio = ensureCtx();
        if (!audio) return;
        const now = audio.currentTime + d;
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 78 : 66, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.14 : 0.1, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      });
    }
  };
})(window.WeddingGame);
