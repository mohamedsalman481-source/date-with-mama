/* Original procedural soundtrack and effects for Date مع ماما.
 * No samples, network requests, speech synthesis, or third-party recordings.
 * See AUDIO-CREDITS.md. */

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const MINOR = [0, 2, 3, 5, 7, 8, 10];

// Notes are [sixteenth-note position, scale degree, duration in sixteenths].
// Each theme has eight individually composed bars, followed by an answering
// eight-bar variation. Chords and percussion also vary through the phrase.
const SCORES = [
  {
    name: 'صباح الفول', bpm: 108, beats: 4, root: 62,
    scale: [0, 1, 4, 5, 7, 8, 10], voice: 'pluck', swing: 0,
    chords: [0, 0, 3, 4, 0, 5, 4, 0],
    bars: [
      [[0, 0, 2], [3, 2, 1], [4, 4, 2], [7, 3, 1], [8, 2, 2], [12, 1, 2], [14, 0, 2]],
      [[0, 0, 3], [4, 2, 2], [6, 3, 2], [10, 4, 2], [12, 2, 3]],
      [[0, 3, 2], [2, 4, 2], [4, 5, 3], [8, 4, 2], [11, 3, 1], [12, 2, 3]],
      [[0, 4, 3], [4, 2, 2], [8, 1, 2], [10, 2, 2], [12, 1, 3]],
      [[0, 0, 2], [2, 2, 2], [5, 4, 1], [6, 7, 2], [10, 6, 2], [12, 4, 3]],
      [[0, 5, 2], [3, 4, 1], [4, 3, 3], [8, 2, 2], [12, 3, 3]],
      [[0, 4, 2], [2, 5, 2], [4, 4, 2], [8, 2, 2], [10, 1, 2], [12, 2, 2], [14, 1, 1]],
      [[0, 0, 5], [8, 4, 2], [10, 2, 2], [12, 0, 3]],
    ],
  },
  {
    name: 'بيض على الجاز', bpm: 116, beats: 4, root: 65,
    scale: MAJOR, voice: 'keys', swing: 0.17,
    chords: [0, 5, 1, 4, 2, 5, 1, 4],
    bars: [
      [[0, 2, 2], [3, 4, 1], [6, 5, 2], [10, 4, 2], [14, 2, 2]],
      [[0, 0, 3], [6, 2, 2], [8, 4, 2], [11, 5, 1], [14, 4, 2]],
      [[2, 3, 2], [4, 5, 2], [8, 6, 2], [10, 5, 2], [14, 3, 2]],
      [[0, 1, 2], [4, 3, 2], [6, 4, 2], [10, 2, 2], [12, 1, 3]],
      [[0, 4, 3], [4, 6, 2], [8, 7, 2], [11, 6, 1], [14, 4, 2]],
      [[0, 5, 2], [3, 4, 1], [6, 2, 2], [10, 0, 2], [14, 2, 2]],
      [[2, 3, 2], [4, 5, 2], [7, 4, 1], [10, 3, 2], [12, 1, 2]],
      [[0, 1, 3], [6, 2, 2], [10, 1, 2], [12, 0, 3]],
    ],
  },
  {
    name: 'فطير بالعسل', bpm: 111, beats: 3, root: 64,
    scale: MINOR, voice: 'marimba', swing: 0,
    chords: [0, 3, 6, 4, 0, 5, 3, 4],
    bars: [
      [[0, 0, 3], [4, 2, 2], [6, 4, 2], [8, 7, 3]],
      [[0, 5, 3], [4, 4, 2], [6, 3, 2], [8, 2, 3]],
      [[0, 6, 3], [4, 4, 2], [8, 3, 3]],
      [[0, 4, 3], [4, 2, 2], [6, 1, 2], [8, 0, 3]],
      [[0, 0, 2], [2, 2, 2], [4, 4, 2], [6, 7, 2], [8, 6, 3]],
      [[0, 5, 3], [4, 7, 2], [6, 5, 2], [8, 4, 3]],
      [[0, 3, 3], [4, 5, 2], [6, 4, 2], [8, 2, 3]],
      [[0, 1, 3], [4, 2, 2], [8, 0, 3]],
    ],
  },
  {
    name: 'كافيه الكرواسون', bpm: 122, beats: 4, root: 60,
    scale: MAJOR, voice: 'reed', swing: 0.2,
    chords: [0, 0, 3, 4, 0, 5, 1, 4],
    bars: [
      [[0, 4, 2], [3, 2, 1], [6, 0, 2], [8, 2, 2], [12, 4, 3]],
      [[0, 5, 3], [6, 4, 2], [10, 2, 2], [14, 0, 2]],
      [[0, 3, 2], [4, 5, 2], [7, 7, 1], [10, 5, 2], [12, 3, 3]],
      [[2, 4, 2], [6, 3, 2], [8, 1, 2], [12, 2, 3]],
      [[0, 4, 2], [3, 7, 1], [6, 9, 2], [10, 7, 2], [14, 4, 2]],
      [[0, 5, 3], [4, 7, 2], [8, 5, 2], [11, 4, 1], [14, 2, 2]],
      [[0, 3, 3], [6, 1, 2], [8, 3, 2], [12, 5, 3]],
      [[0, 4, 2], [4, 2, 2], [8, 1, 2], [12, 0, 3]],
    ],
  },
  {
    name: 'بان كيك وبالونات', bpm: 100, beats: 4, root: 67,
    scale: MAJOR, voice: 'bell', swing: 0,
    chords: [0, 4, 5, 3, 0, 5, 3, 4],
    bars: [
      [[0, 0, 2], [4, 2, 2], [8, 4, 3], [12, 2, 3]],
      [[0, 1, 2], [4, 4, 2], [8, 6, 3], [12, 4, 3]],
      [[0, 5, 2], [2, 4, 2], [4, 2, 3], [10, 0, 2], [12, 2, 3]],
      [[0, 3, 3], [6, 2, 2], [8, 1, 2], [12, 0, 3]],
      [[0, 7, 3], [6, 6, 2], [8, 4, 3], [12, 2, 3]],
      [[0, 5, 3], [4, 4, 2], [8, 2, 3], [12, 0, 3]],
      [[0, 3, 3], [4, 5, 2], [8, 4, 2], [12, 2, 3]],
      [[0, 1, 3], [6, 2, 2], [8, 4, 2], [12, 0, 3]],
    ],
  },
  {
    name: 'لمة السفرة', bpm: 124, beats: 4, root: 62,
    scale: MINOR, voice: 'toy', swing: 0.03,
    chords: [0, 6, 3, 4, 0, 5, 6, 0],
    bars: [
      [[0, 0, 2], [3, 0, 1], [4, 2, 2], [6, 4, 2], [10, 3, 2], [12, 2, 3]],
      [[0, 6, 2], [3, 4, 1], [6, 3, 2], [8, 2, 2], [12, 0, 3]],
      [[0, 3, 2], [2, 5, 2], [5, 7, 1], [6, 5, 2], [10, 4, 2], [12, 3, 3]],
      [[0, 4, 2], [3, 3, 1], [4, 2, 2], [8, 1, 2], [12, 2, 3]],
      [[0, 0, 2], [3, 2, 1], [4, 4, 2], [6, 7, 2], [10, 6, 2], [12, 4, 3]],
      [[0, 5, 2], [3, 4, 1], [6, 3, 2], [8, 2, 2], [12, 0, 3]],
      [[0, 6, 2], [2, 5, 2], [4, 4, 2], [7, 3, 1], [10, 2, 2], [12, 1, 3]],
      [[0, 0, 3], [4, 2, 2], [8, 4, 2], [10, 2, 2], [12, 0, 3]],
    ],
  },
];

const midiHz = midi => 440 * 2 ** ((midi - 69) / 12);
const clamp = (n, a, b) => Math.min(b, Math.max(a, Number.isFinite(Number(n)) ? Number(n) : a));
const degreePitch = (score, degree, root = score.root) => {
  const octave = Math.floor(degree / 7);
  return root + score.scale[((degree % 7) + 7) % 7] + octave * 12;
};

export const BREAKFAST_THEMES = SCORES.map(({ name, bpm, beats, voice }) => ({ name, bpm, beats, voice }));

export class BreakfastAudio {
  constructor() {
    this.context = null;
    this.master = null;
    this.music = null;
    this.duck = null;
    this.effects = null;
    this.voices = new Set();
    this.volume = 0.32;
    this.muted = false;
    this.playing = false;
    this.stage = 0;
    this.step = 0;
    this.nextTime = 0;
    this.timer = null;
    this.noise = null;
    this._unlockPromise = null;
  }

  _createContext() {
    if (this.context) return true;
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtx) return false;
    const ctx = new AudioCtx();
    this.context = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    this.music = ctx.createGain();
    this.music.gain.value = 0.72;
    this.duck = ctx.createGain();
    this.duck.gain.value = 1;
    this.effects = ctx.createGain();
    this.effects.gain.value = 0.8;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 14;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.16;
    this.music.connect(this.duck);
    this.duck.connect(this.master);
    this.effects.connect(this.master);
    this.master.connect(compressor);
    compressor.connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const values = this.noise.getChannelData(0);
    let seed = 6180339;
    for (let i = 0; i < values.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      values[i] = (seed >>> 0) / 2147483648 - 1;
    }
    return true;
  }

  async unlock() {
    try {
      if (!this._createContext()) return false;
      if (this.context.state !== 'running') {
        if (!this._unlockPromise) {
          this._unlockPromise = this.context.resume().finally(() => { this._unlockPromise = null; });
        }
        await this._unlockPromise;
      }
      if (this.context.state !== 'running') return false;
      if (this.playing && !this.timer) this._startScheduler();
      return true;
    } catch {
      // A later real pointer/keyboard gesture can call unlock() again.
      this._unlockPromise = null;
      return false;
    }
  }

  play(stageIndex = 0) {
    const selected = Math.floor(clamp(stageIndex, 0, SCORES.length - 1));
    const changed = selected !== this.stage;
    if (changed || !this.playing) {
      this._stopScheduler();
      this._stopVoices('music');
      this.step = 0;
    }
    this.stage = selected;
    this.playing = true;
    if (this.context?.state === 'running' && !this.timer) this._startScheduler();
  }

  pause() {
    this.playing = false;
    this._stopScheduler();
    this._stopVoices();
  }

  resume() {
    this.playing = true;
    return this.unlock();
  }

  setMuted(value) {
    this.muted = Boolean(value);
    this._setMaster();
  }

  setVolume(value) {
    this.volume = clamp(value, 0, 1);
    this._setMaster();
  }

  _setMaster() {
    if (!this.context || !this.master) return;
    const now = this.context.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, now, 0.025);
  }

  _startScheduler() {
    if (!this.context || this.context.state !== 'running' || !this.playing || this.timer) return;
    this.nextTime = this.context.currentTime + 0.035;
    this._schedule();
    this.timer = setInterval(() => this._schedule(), 25);
  }

  _stopScheduler() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  _schedule() {
    if (!this.playing || this.context?.state !== 'running') return;
    const score = SCORES[this.stage];
    const tick = 60 / score.bpm / 4;
    // When a tab slept, resume from here rather than scheduling missed notes.
    if (this.nextTime < this.context.currentTime - 0.1) this.nextTime = this.context.currentTime + 0.025;
    while (this.nextTime < this.context.currentTime + 0.14) {
      const sub = this.step % (score.beats * 4);
      const swing = sub % 4 === 2 ? score.swing * tick * 2 : 0;
      this._scoreStep(score, this.step, this.nextTime + swing, tick);
      this.nextTime += tick;
      this.step = (this.step + 1) % (score.beats * 4 * 16);
    }
  }

  _scoreStep(score, step, time, tick) {
    const width = score.beats * 4;
    const bar = Math.floor(step / width);
    const sub = step % width;
    const localBar = bar % 8;
    const chord = score.chords[localBar];
    const answering = bar >= 8;
    const notes = score.bars[localBar];
    for (const [at, degree, length] of notes) {
      if (at !== sub) continue;
      // Answering phrases gently change contour and spacing, never pitch-shift
      // the whole score. The final bar resolves to the tonic.
      const answerDegree = answering && localBar !== 7 && sub === 0 ? degree + 2 : degree;
      this._note(degreePitch(score, answerDegree), time, tick * length * 0.9, 0.19, score.voice);
      if (answering && localBar % 2 === 1 && sub === 8) {
        this._note(degreePitch(score, degree - 2), time, tick * 2.5, 0.055, 'bell');
      }
    }
    const isJazz = this.stage === 1 || this.stage === 3;
    if (sub === 0 || sub === 8) {
      const bassDegree = sub === 0 ? chord : chord + 4;
      this._note(degreePitch(score, bassDegree, score.root - 24), time, tick * (isJazz ? 2.5 : 3.2), 0.18, 'bass');
    }
    if (isJazz && (sub === 4 || sub === 12)) {
      this._note(degreePitch(score, chord + (sub === 4 ? 2 : 6), score.root - 24), time, tick * 2.6, 0.12, 'bass');
    }
    const compAt = score.beats === 3 ? [4, 8] : isJazz ? [3, 10] : [4, 12];
    if (compAt.includes(sub)) {
      for (const d of [chord + 2, chord + 4]) {
        this._note(degreePitch(score, d, score.root - 12), time, tick * 2.8, 0.052, 'keys');
      }
    }
    if (this.stage === 0) {
      if (sub === 0 || sub === 8 || (answering && sub === 11)) this._drum(time, 'dum', 0.25);
      if ([4, 6, 12, 14].includes(sub)) this._drum(time, 'tak', sub === 6 ? 0.09 : 0.15);
      if (sub % 2 === 0) this._drum(time, 'shaker', 0.04);
    } else if (this.stage === 1 || this.stage === 3) {
      if (sub === 0 || sub === 8) this._drum(time, 'kick', 0.16);
      if (sub === 4 || sub === 12) this._drum(time, 'brush', 0.1);
      if (sub % 2 === 0) this._drum(time, 'hat', sub % 4 === 0 ? 0.04 : 0.065);
    } else if (this.stage === 2) {
      if (sub === 0) this._drum(time, 'dum', 0.2);
      if (sub === 4 || sub === 8) this._drum(time, 'tak', 0.1);
      if (sub % 2 === 0) this._drum(time, 'shaker', 0.035);
    } else if (this.stage === 4) {
      if (sub === 0 || sub === 8) this._drum(time, 'kick', 0.13);
      if (sub === 4 || sub === 12) this._drum(time, 'wood', 0.075);
      if (sub === 6 || sub === 14) this._drum(time, 'shaker', 0.035);
    } else {
      if ([0, 3, 8, 10].includes(sub)) this._drum(time, 'dum', 0.2);
      if ([4, 6, 12, 14].includes(sub)) this._drum(time, 'tak', 0.12);
      if (sub % 2 === 0 || (answering && sub === 15)) this._drum(time, 'shaker', 0.05);
      if (sub === 7 || sub === 15) this._note(degreePitch(score, chord, score.root - 24), time, tick * 0.6, 0.08, 'bass');
    }
    if (localBar === 7 && (sub === width - 2 || sub === width - 1)) this._drum(time, 'tak', 0.09);
  }

  _track(source, nodes, time, stop, channel) {
    const voice = { source, nodes, channel };
    this.voices.add(voice);
    source.onended = () => {
      this.voices.delete(voice);
      for (const node of nodes) { try { node.disconnect(); } catch {} }
    };
    source.start(time);
    source.stop(stop);
  }

  _stopVoices(channel) {
    for (const voice of [...this.voices]) {
      if (channel && voice.channel !== channel) continue;
      try { voice.source.stop(); } catch {}
      for (const node of voice.nodes) { try { node.disconnect(); } catch {} }
      this.voices.delete(voice);
    }
  }

  _note(midi, time, duration, volume, instrument, channel = 'music') {
    if (!this.context || !Number.isFinite(time)) return;
    const ctx = this.context;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const freq = midiHz(midi);
    const length = Math.max(0.045, duration);
    let attack = 0.006;
    let release = 0.11;
    osc.type = instrument === 'pluck' || instrument === 'bass' || instrument === 'marimba' ? 'triangle' : 'sine';
    if (instrument === 'toy') osc.type = 'square';
    if (instrument === 'reed') { osc.type = 'triangle'; attack = 0.025; release = 0.075; }
    if (instrument === 'bell') { release = 0.32; volume *= 0.7; }
    if (instrument === 'bass') { volume *= 0.9; release = 0.075; }
    if (instrument === 'toy') volume *= 0.58;
    osc.frequency.setValueAtTime(freq, time);
    if (instrument === 'pluck' || instrument === 'marimba') {
      osc.frequency.setValueAtTime(freq * 1.008, time);
      osc.frequency.exponentialRampToValueAtTime(freq, time + 0.035);
    }
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(instrument === 'bass' ? 520 : instrument === 'bell' ? 8000 : instrument === 'toy' ? 1500 : 3200, time);
    if (instrument === 'pluck') filter.frequency.exponentialRampToValueAtTime(900, time + Math.max(0.08, length));
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), time + attack);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.00015, volume * (instrument === 'reed' ? 0.55 : 0.15)), time + Math.max(attack + 0.01, length));
    gain.gain.exponentialRampToValueAtTime(0.0001, time + length + release);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(channel === 'music' ? this.music : this.effects);
    this._track(osc, [osc, filter, gain], time, time + length + release + 0.03, channel);
    // Soft upper partial is used only for the toy-box sound, not every note.
    if (instrument === 'bell') this._sweep(freq * 2.002, freq * 2, time, Math.min(0.32, length + release), volume * 0.14, 'sine', channel);
  }

  _sweep(from, to, time, duration, volume, type = 'sine', channel = 'fx') {
    const ctx = this.context;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, from), time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), time + duration);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(env);
    env.connect(channel === 'music' ? this.music : this.effects);
    this._track(osc, [osc, env], time, time + duration + 0.02, channel);
  }

  _noise(time, duration, volume, frequency, kind = 'highpass', channel = 'music') {
    const ctx = this.context;
    if (!ctx || !this.noise) return;
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = kind === 'bandpass' ? 1.5 : 0.7;
    const env = ctx.createGain();
    env.gain.setValueAtTime(Math.max(0.0002, volume), time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    source.connect(filter);
    filter.connect(env);
    env.connect(channel === 'music' ? this.music : this.effects);
    this._track(source, [source, filter, env], time, time + duration + 0.02, channel);
  }

  _drum(time, type, volume) {
    if (type === 'kick' || type === 'dum') {
      this._sweep(type === 'dum' ? 190 : 130, type === 'dum' ? 74 : 48, time, 0.15, volume, 'sine', 'music');
      return;
    }
    if (type === 'wood') {
      this._sweep(740, 580, time, 0.065, volume, 'triangle', 'music');
      return;
    }
    if (type === 'tak') {
      this._sweep(420, 250, time, 0.055, volume * 0.6, 'triangle', 'music');
      this._noise(time, 0.055, volume * 0.45, 2000, 'bandpass');
      return;
    }
    this._noise(time, type === 'brush' ? 0.16 : type === 'shaker' ? 0.06 : 0.045,
      volume, type === 'brush' ? 3200 : type === 'shaker' ? 5700 : 7500);
  }

  _duckMusic(duration = 0.13) {
    if (!this.duck || !this.context) return;
    const now = this.context.currentTime;
    this.duck.gain.cancelScheduledValues(now);
    this.duck.gain.setValueAtTime(0.55, now);
    this.duck.gain.setTargetAtTime(1, now + duration, 0.08);
  }

  fx(name) {
    if (!this.context || this.context.state !== 'running' || this.muted || this.volume <= 0) return;
    const now = this.context.currentTime + 0.003;
    if (name === 'pop') {
      this._sweep(270, 740, now, 0.095, 0.21);
      this._sweep(740, 560, now + 0.075, 0.045, 0.055);
    } else if (name === 'hit') {
      this._duckMusic();
      this._sweep(500, 130, now, 0.12, 0.25, 'triangle');
      this._noise(now, 0.045, 0.1, 1000, 'bandpass', 'fx');
      this._note(83, now + 0.055, 0.06, 0.11, 'bell', 'fx');
    } else if (name === 'miss') {
      this._sweep(220, 105, now, 0.13, 0.12, 'triangle');
    } else if (name === 'steal') {
      [71, 69, 66].forEach((n, i) => this._note(n, now + i * 0.075, 0.07, 0.13, 'pluck', 'fx'));
    } else if (name === 'counter') {
      this._duckMusic(0.55);
      [0, 0.19, 0.38].forEach((delay, i) => {
        this._sweep(230 + i * 45, 78, now + delay, 0.13, 0.26, 'triangle');
        this._noise(now + delay, 0.05, 0.06, 1200, 'bandpass', 'fx');
      });
      this._sweep(190, 530, now + 0.6, 0.25, 0.15);
    } else if (name === 'win' || name === 'start') {
      this._duckMusic(0.45);
      const notes = name === 'win' ? [72, 76, 79, 84, 79, 84] : [72, 76, 79];
      notes.forEach((n, i) => this._note(n, now + i * 0.095, i === notes.length - 1 ? 0.28 : 0.09, 0.18, 'bell', 'fx'));
    } else if (name === 'lose') {
      this._duckMusic(0.4);
      [69, 65, 62, 57].forEach((n, i) => this._note(n, now + i * 0.13, 0.17, 0.15, 'reed', 'fx'));
    } else if (name === 'tick') {
      this._sweep(950, 780, now, 0.04, 0.065, 'triangle');
    } else if (name === 'combo') {
      [79, 83, 86, 91].forEach((n, i) => this._note(n, now + i * 0.045, 0.075, 0.12, 'bell', 'fx'));
    }
  }

  // Optional clean shutdown for a page/app that replaces its audio instance.
  async dispose() {
    this.pause();
    const ctx = this.context;
    this.context = null;
    this.master = this.music = this.duck = this.effects = this.noise = null;
    if (ctx && ctx.state !== 'closed') {
      try { await ctx.close(); } catch {}
    }
  }
}

export default BreakfastAudio;
