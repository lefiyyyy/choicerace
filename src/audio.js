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

let revIn, dlyIn;

// synthetic stereo room impulse (soft, warm decay)
function makeIR(sec, decay) {
  const len = Math.floor(ctx.sampleRate * sec);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const k = i / len;
      lp += ((Math.random() * 2 - 1) - lp) * (0.55 - 0.4 * k);
      d[i] = lp * Math.pow(1 - k, decay) * (i < 90 ? i / 90 : 1);
    }
  }
  return buf;
}

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  // master chain: low-cut -> glue compressor -> limiter
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 32;
  comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 12;
  comp.ratio.value = 3;
  comp.attack.value = 0.006;
  comp.release.value = 0.25;
  const lim = ctx.createDynamicsCompressor();
  lim.threshold.value = -3;
  lim.knee.value = 0;
  lim.ratio.value = 20;
  lim.attack.value = 0.001;
  lim.release.value = 0.1;
  master = ctx.createGain();
  master.gain.value = 0.95;
  musicBus = ctx.createGain();
  sfxBus = ctx.createGain();
  musicBus.connect(master);
  sfxBus.connect(master);
  master.connect(hp);
  hp.connect(comp);
  comp.connect(lim);
  lim.connect(ctx.destination);
  // reverb (sends from music + sfx)
  const rev = ctx.createConvolver();
  rev.buffer = makeIR(1.9, 2.6);
  revIn = ctx.createGain();
  revIn.gain.value = 1;
  const revOut = ctx.createGain();
  revOut.gain.value = 0.55;
  revIn.connect(rev);
  rev.connect(revOut);
  revOut.connect(master);
  const mSend = ctx.createGain();
  mSend.gain.value = 0.28;
  musicBus.connect(mSend);
  mSend.connect(revIn);
  const sSend = ctx.createGain();
  sSend.gain.value = 0.14;
  sfxBus.connect(sSend);
  sSend.connect(revIn);
  // ping-pong delay for lead / plucks (dotted eighth-ish)
  dlyIn = ctx.createGain();
  const dl = ctx.createDelay(1.2);
  const dr = ctx.createDelay(1.2);
  dl.delayTime.value = 0.38;
  dr.delayTime.value = 0.38;
  const fb = ctx.createGain();
  fb.gain.value = 0.34;
  const dlp = ctx.createBiquadFilter();
  dlp.type = 'lowpass';
  dlp.frequency.value = 3200;
  const merger = ctx.createChannelMerger(2);
  const wet = ctx.createGain();
  wet.gain.value = 0.2;
  dlyIn.connect(dl);
  dl.connect(dlp);
  dlp.connect(dr);
  dr.connect(fb);
  fb.connect(dl);
  dl.connect(merger, 0, 0);
  dr.connect(merger, 0, 1);
  merger.connect(wet);
  wet.connect(musicBus);
  // shared white noise
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  applyGains(true);
  return ctx;
}

// route a node to a bus with optional stereo pan and delay send
function out(node, bus, pan = 0, delaySend = 0) {
  let n = node;
  if (pan && ctx.createStereoPanner) {
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    n.connect(p);
    n = p;
  }
  n.connect(bus);
  if (delaySend > 0) {
    const g = ctx.createGain();
    g.gain.value = delaySend;
    n.connect(g);
    g.connect(dlyIn);
  }
}

function applyGains(instant) {
  if (!ctx) return;
  const muted = platformMute || adMute || hiddenMute;
  const t = ctx.currentTime;
  const mg = muted || !musicOn ? 0 : 0.5;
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

function tone(bus, { type = 'sine', f = 440, f1 = null, t = 0, dur = 0.15, vol = 0.3, a = 0.005, curve = 'exp', detune = 0, lp = null, q = 1, vib = 0, vibF = 6, decay = true, pan = 0, rel = 0.05 }) {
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
  out(g, bus, pan);
  if (decay) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  } else env(g, t, a, vol, dur, rel);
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
// Three arrangements built from a small synth band: warm pad, filter-swept pluck,
// marimba arps, an FM bell lead with ping-pong delay, sub bass and punchy drums.
const TRACKS = {
  menu: {
    bpm: 92,
    chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], // Fmaj7 Em7 Dm7 Cmaj7
    roots: [41, 40, 38, 36],
    style: 'chill',
  },
  run: {
    bpm: 120,
    chords: [[60, 64, 67, 72], [59, 62, 67, 71], [57, 60, 64, 69], [57, 60, 65, 69]], // C G/B Am F
    roots: [48, 47, 45, 41],
    style: 'run',
  },
  boss: {
    bpm: 136,
    chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]],
    roots: [45, 41, 43, 40],
    style: 'boss',
  },
};
// catchy 4-bar hook (step, midi, length in 16ths)
const HOOK = [
  [0, 76, 2], [2, 79, 2], [4, 81, 1], [5, 79, 1], [6, 76, 2], [10, 74, 1], [11, 76, 1], [12, 79, 3],
  [16, 79, 2], [18, 81, 1], [19, 79, 1], [20, 74, 2], [24, 71, 2], [26, 74, 2], [28, 79, 4],
  [32, 81, 2], [34, 84, 2], [36, 83, 1], [37, 81, 1], [38, 79, 2], [42, 76, 1], [43, 79, 1], [44, 81, 3],
  [48, 77, 2], [50, 76, 1], [51, 74, 1], [52, 72, 2], [56, 74, 2], [58, 76, 2], [60, 72, 4],
];
// answer phrase used on alternate loops
const HOOK2 = [
  [0, 72, 1], [1, 74, 1], [2, 76, 2], [4, 79, 2], [6, 76, 1], [7, 74, 1], [8, 72, 4],
  [16, 71, 1], [17, 72, 1], [18, 74, 2], [20, 79, 2], [22, 77, 2], [24, 74, 4],
  [32, 72, 1], [33, 74, 1], [34, 76, 2], [36, 81, 2], [38, 79, 2], [40, 76, 4],
  [48, 77, 2], [50, 76, 2], [52, 74, 2], [54, 72, 2], [56, 71, 2], [58, 72, 4],
];
const BOSS_RIFF = [0, 0, 12, 0, 3, 0, 7, 0, 0, 0, 12, 0, 5, 3, 7, 10];

let seq = null;

function kick(t, v = 1) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(165, t);
  o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.95 * v, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
  o.connect(g);
  out(g, musicBus);
  o.start(t);
  o.stop(t + 0.4);
  noise(musicBus, { t, dur: 0.015, vol: 0.25 * v, type: 'highpass', f: 2500 });
}
function snare(t, v = 1) {
  noise(musicBus, { t, dur: 0.16, vol: 0.3 * v, f: 1900, q: 0.8 });
  noise(musicBus, { t: t + 0.008, dur: 0.09, vol: 0.18 * v, type: 'highpass', f: 5000 });
  tone(musicBus, { type: 'triangle', f: 230, f1: 150, t, dur: 0.09, vol: 0.22 * v });
}
function clap(t, v = 1) {
  for (let i = 0; i < 3; i++) noise(musicBus, { t: t + i * 0.011, dur: 0.05 + (i === 2 ? 0.1 : 0), vol: 0.26 * v, f: 1300, q: 1.1 });
}
function hat(t, v = 1, open = false) {
  noise(musicBus, { t, dur: open ? 0.14 : 0.03, vol: 0.12 * v, type: 'highpass', f: 8000 });
}
function shaker(t, v = 1) {
  noise(musicBus, { t, dur: 0.06, vol: 0.07 * v, type: 'bandpass', f: 6500, q: 1.5, a: 0.02 });
}
function bass(t, m, dur, v = 1) {
  const f = mtof(m);
  tone(musicBus, { type: 'sine', f, t, dur, vol: 0.38 * v, a: 0.006, decay: false, rel: 0.04 });
  const o = ctx.createOscillator();
  const fl = ctx.createBiquadFilter();
  const g = ctx.createGain();
  o.type = 'sawtooth';
  o.frequency.value = f;
  fl.type = 'lowpass';
  fl.Q.value = 3;
  fl.frequency.setValueAtTime(900, t);
  fl.frequency.exponentialRampToValueAtTime(220, t + Math.min(0.25, dur));
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.09 * v, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(fl);
  fl.connect(g);
  out(g, musicBus);
  o.start(t);
  o.stop(t + dur + 0.05);
}
// filter-swept double-saw pluck
function pluck(t, m, v = 1, pan = 0) {
  const f = mtof(m);
  const fl = ctx.createBiquadFilter();
  const g = ctx.createGain();
  fl.type = 'lowpass';
  fl.Q.value = 2.5;
  fl.frequency.setValueAtTime(5200, t);
  fl.frequency.exponentialRampToValueAtTime(650, t + 0.22);
  for (const dt of [-7, 7]) {
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.detune.value = dt;
    o.connect(fl);
    o.start(t);
    o.stop(t + 0.5);
  }
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.06 * v, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
  fl.connect(g);
  out(g, musicBus, pan, 0.25);
}
// marimba: sine fundamental + short 4th harmonic + tick
function mallet(t, m, v = 1, pan = 0) {
  const f = mtof(m);
  tone(musicBus, { type: 'sine', f, t, dur: 0.55, vol: 0.13 * v, pan });
  tone(musicBus, { type: 'sine', f: f * 4, t, dur: 0.07, vol: 0.05 * v, pan });
  tone(musicBus, { type: 'sine', f: f * 9.2, t, dur: 0.02, vol: 0.02 * v, pan });
}
// FM bell lead (bright attack, sweet tail), sent to the delay
function bell(t, m, dur, v = 1) {
  const f = mtof(m);
  const car = ctx.createOscillator();
  const mod = ctx.createOscillator();
  const mg = ctx.createGain();
  const g = ctx.createGain();
  car.type = 'sine';
  mod.type = 'sine';
  car.frequency.value = f;
  mod.frequency.value = f * 3.5;
  mg.gain.setValueAtTime(f * 2.2, t);
  mg.gain.exponentialRampToValueAtTime(f * 0.15, t + 0.35);
  mod.connect(mg);
  mg.connect(car.frequency);
  const len = Math.max(0.35, dur + 0.25);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.11 * v, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.03 * v, t + Math.min(dur, 0.3) + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  car.connect(g);
  out(g, musicBus, 0, 0.45);
  car.start(t);
  mod.start(t);
  car.stop(t + len + 0.05);
  mod.stop(t + len + 0.05);
  // soft square doubling an octave below for body
  tone(musicBus, { type: 'square', f: f / 2, t, dur: dur * 0.9, vol: 0.018 * v, lp: 1800, a: 0.01, decay: false });
}
// warm detuned pad for one bar
function pad(t, chord, dur, v = 1) {
  const fl = ctx.createBiquadFilter();
  fl.type = 'lowpass';
  fl.frequency.value = 1300;
  fl.Q.value = 0.6;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.028 * v, t + 0.35);
  g.gain.setValueAtTime(0.028 * v, t + dur - 0.3);
  g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.25);
  fl.connect(g);
  out(g, musicBus);
  chord.forEach((m, i) => {
    for (const dt of [-11, 9]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = mtof(m);
      o.detune.value = dt + i;
      o.connect(fl);
      o.start(t);
      o.stop(t + dur + 0.3);
    }
  });
}

function schedule() {
  if (!seq || !ctx) return;
  const tr = TRACKS[seq.track];
  const stepDur = 60 / tr.bpm / 4 / seq.rate;
  // after a stall (throttled timer) skip ahead instead of firing a burst of late notes
  if (seq.next < ctx.currentTime - 0.1) seq.next = ctx.currentTime + 0.02;
  // silent: keep the clock running but don't build any nodes
  const silent = !musicOn || platformMute || adMute || hiddenMute;
  while (seq.next < ctx.currentTime + 0.16) {
    if (silent) {
      seq.step++;
      seq.next += stepDur;
      continue;
    }
    const t = seq.next;
    const s = seq.step % 64;
    const bar = Math.floor(s / 16);
    const b = s % 16;
    const loop = Math.floor(seq.step / 64);
    const chord = tr.chords[bar];
    const root = tr.roots[bar];
    const swing = b % 2 === 1 ? stepDur * 0.1 : 0;
    const tt = t + swing;
    const barDur = stepDur * 16;
    if (tr.style === 'run') {
      if (b === 0) pad(tt, chord.map((m) => m - 12), barDur, seq.fever ? 1.2 : 1);
      if (b % 4 === 0) kick(tt);
      if (b === 4 || b === 12) {
        snare(tt, 0.9);
        clap(tt, 0.6);
      }
      if (b % 2 === 1) hat(tt, b % 4 === 3 ? 0.9 : 0.55, b === 14);
      shaker(tt, b % 2 ? 0.6 : 1);
      if ([0, 3, 6, 8, 11, 14].includes(b)) bass(tt, root + (b === 6 || b === 14 ? 7 : b === 8 ? 12 : 0) - 12, stepDur * 1.7);
      if ([2, 6, 10, 14].includes(b)) chord.slice(0, 3).forEach((m, i) => pluck(tt, m, 0.7, (i - 1) * 0.35));
      const hookOn = loop % 4 === 1 || loop % 4 === 2 || seq.fever;
      if (hookOn) {
        const H = loop % 4 === 2 ? HOOK2 : HOOK;
        for (const n of H) if (n[0] === s) bell(tt, n[1], n[2] * stepDur, seq.fever ? 1.15 : 1);
      } else if (b % 2 === 0) mallet(tt, chord[(b / 2) % chord.length] + 12, 0.7, b % 4 ? 0.3 : -0.3);
      if (seq.fever && b % 2 === 1) mallet(tt, chord[(b >> 1) % chord.length] + 24, 0.5, 0.4);
      if (b === 15 && bar === 3) noise(musicBus, { t: tt - stepDur * 3, dur: stepDur * 3.5, vol: 0.06, f: 500, f1: 7000, q: 1, a: stepDur * 3 });
    } else if (tr.style === 'chill') {
      if (b === 0) pad(tt, chord, barDur, 1.1);
      if (b === 0) kick(tt, 0.45);
      if (b === 10) kick(tt, 0.3);
      if (b === 8) clap(tt, 0.25);
      if (b % 2 === 0) shaker(tt, b % 4 ? 0.5 : 0.8);
      if ([0, 6, 10].includes(b)) bass(tt, root - 12, stepDur * 3, 0.65);
      const arp = [0, 1, 2, 3, 2, 1, 3, 2];
      if (b % 2 === 0) mallet(tt, chord[arp[(b / 2) % 8]] + 12, 0.75, ((b / 2) % 2 ? 0.35 : -0.35));
      if (loop % 2 === 1 && (b === 0 || b === 6 || b === 12)) bell(tt, chord[3] + 24 - (b === 6 ? 3 : 0), stepDur * 2, 0.45);
    } else if (tr.style === 'boss') {
      if (b === 0) pad(tt, chord, barDur, 0.9);
      if (b % 4 === 0) kick(tt, 1);
      if (b === 4 || b === 12) {
        snare(tt, 1);
        clap(tt, 0.7);
      }
      hat(tt, b % 2 ? 0.7 : 0.4);
      bass(tt, root + BOSS_RIFF[b] - 12, stepDur * 0.9, 0.95);
      if (b % 4 === 2) pluck(tt, chord[(b >> 2) % 3] + 12, 0.8, b % 8 === 2 ? -0.4 : 0.4);
      if (loop % 2 === 1 && [0, 3, 6, 8, 12].includes(b)) bell(tt, root + 24 + BOSS_RIFF[(b + 4) % 16], stepDur * 2, 0.6);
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
