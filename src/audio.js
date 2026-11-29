// ---------------------------------------------------------------------------
// Audio: every sound and all music are synthesized live with WebAudio.
// Zero download size, no licensing, and fully original.
// Respects the CrazyGames muteAudio setting (takes priority over in-game toggles).
// ---------------------------------------------------------------------------

let ctx = null;
let master, musicBus, sfxBus, comp, noiseBuf;
let musicOn = true;
let sfxOn = true;
let vibeOn = true;
let platformMute = false;
let adMute = false;
let hiddenMute = false;

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.knee.value = 10;
  comp.ratio.value = 4;
  comp.attack.value = 0.004;
  comp.release.value = 0.2;
  master = ctx.createGain();
  master.gain.value = 0.9;
  musicBus = ctx.createGain();
  sfxBus = ctx.createGain();
  musicBus.connect(master);
  sfxBus.connect(master);
  master.connect(comp);
  comp.connect(ctx.destination);
  // shared white noise
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  applyGains(true);
  return ctx;
}

function applyGains(instant) {
  if (!ctx) return;
  const muted = platformMute || adMute || hiddenMute;
  const t = ctx.currentTime;
  const mg = muted || !musicOn ? 0 : 0.42;
  const sg = muted || !sfxOn ? 0 : 0.85;
  musicBus.gain.cancelScheduledValues(t);
  sfxBus.gain.cancelScheduledValues(t);
  if (instant) {
    musicBus.gain.value = mg;
    sfxBus.gain.value = sg;
  } else {
    musicBus.gain.setTargetAtTime(mg, t, 0.08);
    sfxBus.gain.setTargetAtTime(sg, t, 0.03);
  }
}

// ---- low level voices ------------------------------------------------------
function env(g, t, a, peak, dur, rel = 0.05) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.setValueAtTime(peak, t + Math.max(a, dur - rel));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}

function tone(bus, { type = 'sine', f = 440, f1 = null, t = 0, dur = 0.15, vol = 0.3, a = 0.005, curve = 'exp', detune = 0, lp = null, q = 1, vib = 0, vibF = 6, decay = true }) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (detune) o.detune.value = detune;
  if (f1 != null) {
    if (curve === 'exp') o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    else o.frequency.linearRampToValueAtTime(f1, t + dur);
  }
  let node = o;
  if (lp) {
    const fl = ctx.createBiquadFilter();
    fl.type = 'lowpass';
    fl.frequency.value = lp;
    fl.Q.value = q;
    o.connect(fl);
    node = fl;
  }
  if (vib) {
    const l = ctx.createOscillator();
    const lg = ctx.createGain();
    l.frequency.value = vibF;
    lg.gain.value = vib;
    l.connect(lg);
    lg.connect(o.frequency);
    l.start(t);
    l.stop(t + dur + 0.05);
  }
  node.connect(g);
  g.connect(bus);
  if (decay) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  } else env(g, t, a, vol, dur);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(bus, { t = 0, dur = 0.1, vol = 0.3, type = 'bandpass', f = 1000, f1 = null, q = 1, a = 0.002 }) {
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  const fl = ctx.createBiquadFilter();
  fl.type = type;
  fl.frequency.setValueAtTime(f, t);
  if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
  fl.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl);
  fl.connect(g);
  g.connect(bus);
  s.start(t, Math.random() * 0.5);
  s.stop(t + dur + 0.05);
}

// ---- sound effects -------------------------------------------------------------
const last = {};
const SFX = {
  eatJunk(t, p = 0) {
    const k = Math.pow(2, p / 12);
    noise(sfxBus, { t, dur: 0.06, vol: 0.35, f: 900, q: 1.5 });
    tone(sfxBus, { type: 'square', f: 260 * k, f1: 130 * k, t, dur: 0.09, vol: 0.12, lp: 1400 });
    noise(sfxBus, { t: t + 0.085, dur: 0.05, vol: 0.25, f: 1300, q: 2 });
    tone(sfxBus, { type: 'sine', f: 520 * k, f1: 700 * k, t: t + 0.08, dur: 0.07, vol: 0.12 });
  },
  eatVeg(t, p = 0) {
    const k = Math.pow(2, p / 12);
    noise(sfxBus, { t, dur: 0.04, vol: 0.3, type: 'highpass', f: 3000 });
    noise(sfxBus, { t: t + 0.045, dur: 0.04, vol: 0.25, type: 'highpass', f: 4000 });
    tone(sfxBus, { type: 'sine', f: 880 * k, f1: 1400 * k, t, dur: 0.1, vol: 0.12 });
  },
  coin(t, p = 0) {
    const k = Math.pow(2, Math.min(p, 14) / 12);
    tone(sfxBus, { type: 'triangle', f: 988 * k, t, dur: 0.07, vol: 0.18 });
    tone(sfxBus, { type: 'triangle', f: 1319 * k, t: t + 0.055, dur: 0.16, vol: 0.18 });
  },
  gateGood(t) {
    tone(sfxBus, { type: 'sine', f: 380, f1: 1300, t, dur: 0.22, vol: 0.2 });
    [0, 4, 7, 12].forEach((s, i) => tone(sfxBus, { type: 'triangle', f: mtof(72 + s), t: t + 0.05 + i * 0.05, dur: 0.18, vol: 0.12 }));
    noise(sfxBus, { t, dur: 0.25, vol: 0.12, f: 600, f1: 3000, q: 0.8 });
  },
  gateBad(t) {
    tone(sfxBus, { type: 'sawtooth', f: 520, f1: 160, t, dur: 0.35, vol: 0.14, lp: 1200 });
    tone(sfxBus, { type: 'square', f: 260, f1: 90, t: t + 0.04, dur: 0.3, vol: 0.06, lp: 900 });
  },
  gateMystery(t) {
    [0, 3, 6, 9, 12, 15].forEach((s, i) => tone(sfxBus, { type: 'triangle', f: mtof(67 + s), t: t + i * 0.035, dur: 0.12, vol: 0.1 }));
  },
  smash(t) {
    noise(sfxBus, { t, dur: 0.45, vol: 0.55, type: 'lowpass', f: 2400, f1: 200 });
    tone(sfxBus, { type: 'sine', f: 120, f1: 38, t, dur: 0.35, vol: 0.6 });
    for (let i = 0; i < 4; i++) noise(sfxBus, { t: t + 0.04 + i * 0.045, dur: 0.05, vol: 0.18, f: 1800 + i * 500, q: 3 });
  },
  bonk(t) {
    tone(sfxBus, { type: 'sine', f: 330, f1: 90, t, dur: 0.32, vol: 0.4, vib: 30, vibF: 18 });
    noise(sfxBus, { t, dur: 0.12, vol: 0.3, type: 'lowpass', f: 700 });
  },
  squeeze(t) {
    tone(sfxBus, { type: 'sine', f: 700, f1: 1500, t, dur: 0.18, vol: 0.18, vib: 80, vibF: 30, curve: 'lin' });
    tone(sfxBus, { type: 'sine', f: 1500, f1: 650, t: t + 0.18, dur: 0.2, vol: 0.16, vib: 80, vibF: 30, curve: 'lin' });
  },
  whoosh(t) {
    noise(sfxBus, { t, dur: 0.35, vol: 0.25, f: 400, f1: 2400, q: 1.2, a: 0.08 });
  },
  jump(t) {
    tone(sfxBus, { type: 'square', f: 240, f1: 760, t, dur: 0.18, vol: 0.1, lp: 2400 });
    noise(sfxBus, { t, dur: 0.2, vol: 0.15, f: 800, f1: 3000, q: 1 });
  },
  land(t) {
    noise(sfxBus, { t, dur: 0.18, vol: 0.35, type: 'lowpass', f: 500 });
    tone(sfxBus, { type: 'sine', f: 140, f1: 50, t, dur: 0.18, vol: 0.35 });
  },
  power(t) {
    [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => tone(sfxBus, { type: 'square', f: mtof(64 + s), t: t + i * 0.045, dur: 0.12, vol: 0.07, lp: 3200 }));
  },
  fever(t) {
    tone(sfxBus, { type: 'sawtooth', f: 200, f1: 1600, t, dur: 0.9, vol: 0.12, lp: 3000, curve: 'exp' });
    noise(sfxBus, { t, dur: 0.9, vol: 0.18, f: 300, f1: 6000, q: 1.5, a: 0.5 });
    [0, 7, 12, 19, 24].forEach((s, i) => tone(sfxBus, { type: 'triangle', f: mtof(72 + s), t: t + 0.7 + i * 0.05, dur: 0.3, vol: 0.12 }));
  },
  tick(t, p = 0) {
    tone(sfxBus, { type: 'square', f: 1800 * Math.pow(2, p / 12), t, dur: 0.025, vol: 0.06, lp: 5000 });
  },
  multi(t, p = 0) {
    const k = Math.pow(2, p / 12);
    tone(sfxBus, { type: 'triangle', f: 523 * k, t, dur: 0.12, vol: 0.18 });
    tone(sfxBus, { type: 'square', f: 1046 * k, t, dur: 0.08, vol: 0.05, lp: 3000 });
  },
  win(t) {
    const seq = [60, 64, 67, 72, 76, 79, 84];
    seq.forEach((m, i) => tone(sfxBus, { type: 'square', f: mtof(m), t: t + i * 0.07, dur: 0.16, vol: 0.07, lp: 3500 }));
    [72, 76, 79, 84].forEach((m) => tone(sfxBus, { type: 'triangle', f: mtof(m), t: t + 0.5, dur: 0.9, vol: 0.1, decay: false }));
    noise(sfxBus, { t: t + 0.5, dur: 0.8, vol: 0.12, type: 'highpass', f: 6000 });
  },
  lose(t) {
    [67, 66, 65].forEach((m, i) => tone(sfxBus, { type: 'sawtooth', f: mtof(m - 12), t: t + i * 0.28, dur: 0.26, vol: 0.12, lp: 1100, decay: false }));
    tone(sfxBus, { type: 'sawtooth', f: mtof(52), f1: mtof(50), t: t + 0.84, dur: 0.7, vol: 0.12, lp: 900, vib: 6, vibF: 5, decay: false });
  },
  click(t) {
    tone(sfxBus, { type: 'sine', f: 520, f1: 980, t, dur: 0.06, vol: 0.22 });
  },
  back(t) {
    tone(sfxBus, { type: 'sine', f: 760, f1: 420, t, dur: 0.07, vol: 0.18 });
  },
  buy(t) {
    tone(sfxBus, { type: 'triangle', f: 1568, t, dur: 0.1, vol: 0.18 });
    tone(sfxBus, { type: 'triangle', f: 2093, t: t + 0.08, dur: 0.3, vol: 0.18 });
    noise(sfxBus, { t: t + 0.05, dur: 0.35, vol: 0.1, type: 'highpass', f: 7000 });
  },
  stamp(t) {
    tone(sfxBus, { type: 'sine', f: 160, f1: 45, t, dur: 0.3, vol: 0.55 });
    noise(sfxBus, { t, dur: 0.15, vol: 0.4, f: 1500, q: 0.7 });
  },
  tap(t, p = 0) {
    tone(sfxBus, { type: 'sine', f: 180 * Math.pow(2, p / 12), f1: 60, t, dur: 0.14, vol: 0.45 });
    noise(sfxBus, { t, dur: 0.07, vol: 0.25, f: 1200, q: 1 });
  },
  splash(t) {
    noise(sfxBus, { t, dur: 0.9, vol: 0.45, type: 'lowpass', f: 3000, f1: 300, a: 0.01 });
    noise(sfxBus, { t: t + 0.05, dur: 0.6, vol: 0.2, type: 'highpass', f: 3000 });
  },
  gift(t) {
    noise(sfxBus, { t, dur: 0.4, vol: 0.2, f: 500, f1: 5000, q: 1 });
    [0, 4, 7, 11, 14, 19, 24].forEach((s, i) => tone(sfxBus, { type: 'triangle', f: mtof(76 + s), t: t + 0.25 + i * 0.05, dur: 0.25, vol: 0.12 }));
  },
  star(t, p = 0) {
    tone(sfxBus, { type: 'triangle', f: mtof(79 + p * 4), t, dur: 0.35, vol: 0.2 });
    tone(sfxBus, { type: 'sine', f: mtof(91 + p * 4), t: t + 0.02, dur: 0.3, vol: 0.08 });
  },
  pop(t) {
    tone(sfxBus, { type: 'sine', f: 300, f1: 1200, t, dur: 0.05, vol: 0.25 });
  },
  sweat(t) {
    tone(sfxBus, { type: 'sine', f: 1200, f1: 600, t, dur: 0.05, vol: 0.06 });
  },
  burp(t) {
    tone(sfxBus, { type: 'sawtooth', f: 110, f1: 80, t, dur: 0.35, vol: 0.2, lp: 500, vib: 20, vibF: 25 });
  },
};

// ---- music -------------------------------------------------------------------------
const TRACKS = {
  menu: { bpm: 96, chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], roots: [48, 43, 45, 41], drums: 'soft', lead: false },
  run: { bpm: 118, chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], roots: [48, 43, 45, 41], drums: 'full', lead: true },
  boss: { bpm: 138, chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]], roots: [45, 41, 43, 40], drums: 'boss', lead: false },
};
// catchy 4-bar hook (step, midi, length in 16ths)
const HOOK = [
  [0, 76, 2], [2, 79, 2], [4, 81, 1], [5, 79, 1], [6, 76, 2], [10, 74, 1], [11, 76, 1], [12, 79, 3],
  [16, 79, 2], [18, 81, 1], [19, 79, 1], [20, 74, 2], [24, 71, 2], [26, 74, 2], [28, 79, 4],
  [32, 81, 2], [34, 84, 2], [36, 83, 1], [37, 81, 1], [38, 79, 2], [42, 76, 1], [43, 79, 1], [44, 81, 3],
  [48, 77, 2], [50, 76, 1], [51, 74, 1], [52, 72, 2], [56, 74, 2], [58, 76, 2], [60, 72, 4],
];
const BOSS_RIFF = [0, 0, 12, 0, 3, 0, 7, 0, 0, 0, 12, 0, 5, 3, 7, 10];

let seq = null;

function kick(t, v = 1) {
  tone(musicBus, { type: 'sine', f: 150, f1: 42, t, dur: 0.28, vol: 0.9 * v });
}
function clap(t, v = 1) {
  for (let i = 0; i < 3; i++) noise(musicBus, { t: t + i * 0.012, dur: 0.06 + (i === 2 ? 0.08 : 0), vol: 0.32 * v, f: 1400, q: 1.2 });
}
function hat(t, v = 1, open = false) {
  noise(musicBus, { t, dur: open ? 0.12 : 0.035, vol: 0.16 * v, type: 'highpass', f: 7500 });
}
function bass(t, m, dur, v = 1) {
  tone(musicBus, { type: 'triangle', f: mtof(m), t, dur, vol: 0.42 * v, a: 0.006 });
  tone(musicBus, { type: 'square', f: mtof(m), t, dur: dur * 0.8, vol: 0.05 * v, lp: 600 });
}
function pluck(t, m, v = 1) {
  tone(musicBus, { type: 'triangle', f: mtof(m), t, dur: 0.32, vol: 0.13 * v });
  tone(musicBus, { type: 'sine', f: mtof(m + 12), t, dur: 0.12, vol: 0.06 * v });
}
function lead(t, m, dur, v = 1) {
  tone(musicBus, { type: 'square', f: mtof(m), t, dur, vol: 0.06 * v, lp: 2600, a: 0.01, decay: false, vib: 3, vibF: 5.5 });
  tone(musicBus, { type: 'triangle', f: mtof(m), t, dur, vol: 0.09 * v, a: 0.01, decay: false, detune: 7 });
}

function schedule() {
  if (!seq || !ctx) return;
  const tr = TRACKS[seq.track];
  const stepDur = 60 / tr.bpm / 4 / seq.rate;
  while (seq.next < ctx.currentTime + 0.14) {
    const t = seq.next;
    const s = seq.step % 64;
    const bar = Math.floor(s / 16);
    const b = s % 16;
    const loop = Math.floor(seq.step / 64);
    const chord = tr.chords[bar];
    const root = tr.roots[bar];
    const swing = b % 2 === 1 ? stepDur * 0.12 : 0;
    const tt = t + swing;
    if (tr.drums === 'full') {
      if (b % 4 === 0) kick(tt);
      if (b === 4 || b === 12) clap(tt, 0.9);
      if (b % 2 === 1) hat(tt, b % 4 === 3 ? 0.9 : 0.5, b === 14);
      if ([0, 3, 6, 8, 11, 14].includes(b)) bass(tt, root + (b === 6 || b === 14 ? 7 : b === 8 ? 12 : 0), stepDur * 1.6);
      if ([2, 5, 10, 13].includes(b)) chord.forEach((m) => pluck(tt, m + 12, 0.8));
      if (tr.lead && (loop % 4 === 1 || loop % 4 === 2 || seq.fever)) {
        for (const n of HOOK) if (n[0] === s) lead(tt, n[1] + (loop % 4 === 2 ? 0 : 0), n[2] * stepDur * 0.95, seq.fever ? 1.1 : 1);
      } else if (b % 2 === 0) {
        pluck(tt, chord[(b / 2) % 3] + 24, 0.45);
      }
      if (seq.fever && b % 2 === 0) pluck(tt, chord[(b / 2) % 3] + 24, 0.6);
    } else if (tr.drums === 'soft') {
      if (b === 0) kick(tt, 0.45);
      if (b === 8) kick(tt, 0.3);
      if (b % 4 === 2) hat(tt, 0.35);
      if ([0, 6, 10].includes(b)) bass(tt, root, stepDur * 3, 0.7);
      if (b % 2 === 0) pluck(tt, chord[(b / 2) % 3] + 12 + (b >= 8 ? 12 : 0), 0.7);
    } else if (tr.drums === 'boss') {
      if (b % 4 === 0) kick(tt, 1);
      if (b === 4 || b === 12) clap(tt, 1);
      if (b % 2 === 1) hat(tt, 0.6);
      bass(tt, root + BOSS_RIFF[b], stepDur * 0.9, 0.9);
      if (b === 0 || b === 10) chord.forEach((m) => tone(musicBus, { type: 'sawtooth', f: mtof(m + 12), t: tt, dur: stepDur * 3, vol: 0.035, lp: 1800 }));
    }
    seq.step++;
    seq.next += stepDur;
  }
}

// ---- public API -----------------------------------------------------------------------
export const Audio = {
  unlock() {
    const c = ensure();
    if (c && c.state !== 'running' && !hiddenMute) c.resume().catch(() => {});
  },
  get ready() {
    return !!ctx;
  },
  setPrefs(music, sfx, vibration = true) {
    musicOn = music;
    sfxOn = sfx;
    vibeOn = vibration;
    applyGains();
  },
  setPlatformMute(m) {
    platformMute = !!m;
    applyGains();
  },
  setAdMute(m) {
    adMute = !!m;
    applyGains();
  },
  setHidden(h) {
    hiddenMute = h;
    if (!ctx) return;
    if (h) ctx.suspend().catch(() => {});
    else ctx.resume().catch(() => {});
    applyGains(true);
  },
  play(name, p = 0, delay = 0) {
    if (!ctx || !SFX[name] || !sfxOn || platformMute || adMute) return;
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime;
    // rate-limit identical sounds
    if (last[name] && now - last[name] < 0.025 && !delay) return;
    last[name] = now;
    SFX[name](now + 0.005 + delay, p);
  },
  music(track) {
    if (!ctx) {
      this._pending = track;
      return;
    }
    if (seq && seq.track === track) return;
    if (!seq) {
      seq = { track, step: 0, next: ctx.currentTime + 0.05, rate: 1, fever: false };
      this._timer = setInterval(schedule, 30);
    } else {
      seq.track = track;
      seq.step = 0;
      seq.next = Math.max(seq.next, ctx.currentTime + 0.05);
    }
  },
  startPending() {
    if (this._pending && ctx) {
      const t = this._pending;
      this._pending = null;
      this.music(t);
    }
  },
  setFever(on) {
    if (seq) {
      seq.fever = on;
      seq.rate = on ? 1.08 : 1;
    }
  },
  vibrate(ms) {
    if (!vibeOn) return;
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (e) {
      /* ignore */
    }
  },
};
