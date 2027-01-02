(() => {
  const LammaAudio = {
    muted: false,
    ctx: null,

    ensureContext() {
      if (this.muted) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    setMuted(flag) {
      this.muted = Boolean(flag);
    },

    tone(freq, duration = 0.12, type = "sine", gainVal = 0.12, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + duration + 0.02);
    },

    tick(urgent = false) {
      this.tone(urgent ? 980 : 660, 0.07, "triangle", urgent ? 0.16 : 0.09);
    },

    timeUp() {
      this.tone(440, 0.18, "sawtooth", 0.12, 0);
      this.tone(330, 0.28, "sawtooth", 0.12, 0.16);
    },

    countdownStep(num) {
      const baseFreq = 520 + (6 - num) * 75;
      this.tone(baseFreq, 0.16, "sine", 0.15);
    },

    wheelTick() {
      this.tone(780, 0.04, "square", 0.05);
    },

    correct() {
      this.tone(587.33, 0.12, "triangle", 0.14, 0);
      this.tone(880, 0.22, "triangle", 0.14, 0.11);
    },

    wrong() {
      this.tone(260, 0.22, "sine", 0.13, 0);
    },

    submitClick() {
      this.tone(520, 0.05, "sine", 0.07);
    },

    lifeline() {
      this.tone(660, 0.09, "triangle", 0.11, 0);
      this.tone(990, 0.14, "triangle", 0.11, 0.08);
    },

    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => this.tone(n, 0.22, "triangle", 0.15, idx * 0.12));
    }
  };

  window.LammaAudio = LammaAudio;
})();