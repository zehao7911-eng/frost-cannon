// Visceral 3D Demolition & Christmas Toy Cannon Web Audio Foley Engine

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function makeFilter(ctx, type, freq, q = 1) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

export class CannonAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfxBus = null;
    this.noiseBuf = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.90;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.knee.value = 18;
      comp.ratio.value = 3.5;

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.96;

      this.sfxBus.connect(comp);
      comp.connect(this.master);
      this.master.connect(this.ctx.destination);

      const len = Math.floor(this.ctx.sampleRate * 1.0);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.90, this.ctx.currentTime, 0.02);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  _chime(time, freq, dur, vol) {
    if (!this.ctx || !Number.isFinite(freq) || freq <= 0) return;
    const osc = this.ctx.createOscillator();
    const over = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const og = this.ctx.createGain();
    osc.type = 'sine';
    over.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    over.frequency.setValueAtTime(freq * 2.0, time);
    og.gain.value = 0.24;

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    osc.connect(g);
    over.connect(og);
    og.connect(g);
    g.connect(this.sfxBus);
    osc.start(time);
    over.start(time);
    osc.stop(time + dur + 0.03);
    over.stop(time + dur + 0.03);
  }

  _sleighJingle(time, vol = 0.20) {
    if (!this.ctx || !this.noiseBuf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = makeFilter(this.ctx, 'bandpass', 8200, 3.4);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0008, time + 0.14);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfxBus);
    src.start(time);
    src.stop(time + 0.15);
  }

  // Punchy Brass-and-Oak Toy Cannon THOOMP!
  playCannonFire(ammoType = 'snowball') {
    this.ensureContext();
    const t = this.ctx.currentTime;

    const thump = this.ctx.createOscillator();
    const tg = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(ammoType === 'bell' ? 135 : 175, t);
    thump.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    tg.gain.setValueAtTime(0.55, t);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    thump.connect(tg);
    tg.connect(this.sfxBus);
    thump.start(t);
    thump.stop(t + 0.24);

    // Air-cannon blast puff
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const lp = makeFilter(this.ctx, 'lowpass', 1400, 0.8);
    lp.frequency.exponentialRampToValueAtTime(260, t + 0.18);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.36, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.20);
    src.connect(lp);
    lp.connect(ng);
    ng.connect(this.sfxBus);
    src.start(t);
    src.stop(t + 0.22);

    if (ammoType === 'bell') {
      this._chime(t + 0.01, midiToFreq(64), 0.55, 0.26);
      this._sleighJingle(t + 0.02, 0.24);
    } else if (ammoType === 'triple') {
      this._chime(t + 0.01, midiToFreq(79), 0.24, 0.18);
    } else if (ammoType === 'bomb') {
      this._chime(t + 0.01, midiToFreq(58), 0.28, 0.18);
    }
  }

  // Mid-air Triple Frost Snowball Split!
  playTripleSplit() {
    this.ensureContext();
    const t = this.ctx.currentTime;
    [76, 81, 88].forEach((m, i) => {
      this._chime(t + i * 0.025, midiToFreq(m), 0.26, 0.20);
    });
  }

  // Hyper-Satisfying Crystal Ice Pillar SHATTER!
  playIceShatter() {
    this.ensureContext();
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = makeFilter(this.ctx, 'highpass', 3600, 1.2);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.30, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.sfxBus);
    src.start(t);
    src.stop(t + 0.18);

    // Sparkling cascading crystal shards!
    [88, 93, 96, 84].forEach((m, i) => {
      this._chime(t + i * 0.018, midiToFreq(m + Math.random() * 2), 0.22, 0.14);
    });
  }

  // Crisp Gingerbread & Candy-Cane Timber CRUNCH/SNAP!
  playWoodCrunch(broken = false) {
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(broken ? 260 : 210, t);
    osc.frequency.exponentialRampToValueAtTime(68, t + 0.08);
    g.gain.setValueAtTime(broken ? 0.36 : 0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + 0.10);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = makeFilter(this.ctx, 'bandpass', 1800, 1.4);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(broken ? 0.28 : 0.16, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(this.sfxBus);
    src.start(t);
    src.stop(t + 0.085);
  }

  // MASSIVE Bauble-Bomb / Cinnamon-Bomb KA-BOOM!
  playBombExplode() {
    this.ensureContext();
    const t = this.ctx.currentTime;

    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(125, t);
    sub.frequency.exponentialRampToValueAtTime(28, t + 0.42);
    sg.gain.setValueAtTime(0.68, t);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
    sub.connect(sg);
    sg.connect(this.sfxBus);
    sub.start(t);
    sub.stop(t + 0.50);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const lp = makeFilter(this.ctx, 'lowpass', 2200, 0.7);
    lp.frequency.exponentialRampToValueAtTime(180, t + 0.46);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.48, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.50);
    src.connect(lp);
    lp.connect(ng);
    ng.connect(this.sfxBus);
    src.start(t);
    src.stop(t + 0.52);

    this._sleighJingle(t + 0.05, 0.24);
  }

  // Comical Cheeky Snowman POP (hat & carrot flying!)
  playSnowmanPop(isKing = false) {
    this.ensureContext();
    const t = this.ctx.currentTime;

    // Snow poof
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = makeFilter(this.ctx, 'bandpass', 1100, 0.9);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.32, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(this.sfxBus);
    src.start(t);
    src.stop(t + 0.20);

    // Playful comic upward pop-boing!
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isKing ? 180 : 280, t);
    osc.frequency.exponentialRampToValueAtTime(isKing ? 680 : 880, t + 0.14);
    g.gain.setValueAtTime(0.30, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + 0.20);

    if (isKing) {
      [65, 69, 72, 77, 81, 84].forEach((m, i) => {
        this._chime(t + 0.04 + i * 0.045, midiToFreq(m), 0.65, 0.22);
      });
      this._sleighJingle(t + 0.08, 0.30);
    } else {
      this._chime(t + 0.03, midiToFreq(77), 0.28, 0.20);
      this._chime(t + 0.07, midiToFreq(84), 0.32, 0.18);
    }
  }

  // Rescued Locked Gift Bursts Open -> Toy Pop!
  playGiftRescue() {
    this.ensureContext();
    const t = this.ctx.currentTime;
    [72, 76, 79, 84].forEach((m, i) => {
      this._chime(t + i * 0.035, midiToFreq(m), 0.42, 0.20);
    });
    this._sleighJingle(t + 0.04, 0.24);
  }

  playStageClear(finalVictory = false) {
    this.ensureContext();
    const t = this.ctx.currentTime;
    const notes = finalVictory ? [65, 69, 72, 77, 81, 84, 89] : [65, 69, 72, 77, 81];
    notes.forEach((m, i) => {
      this._chime(t + i * 0.055, midiToFreq(m), finalVictory ? 0.95 : 0.55, 0.22);
    });
    this._sleighJingle(t + 0.10, 0.28);
    if (finalVictory) this._sleighJingle(t + 0.34, 0.26);
  }

  playFail() {
    this.ensureContext();
    const t = this.ctx.currentTime;
    [64, 62, 60, 57].forEach((m, i) => {
      this._chime(t + i * 0.13, midiToFreq(m), 0.36, 0.18);
    });
  }
}
