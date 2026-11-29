// ---------------------------------------------------------------------------
// Deterministic level generator. Level N always produces the same layout
// (fair retries), difficulty and mechanics ramp up gradually.
// ---------------------------------------------------------------------------
import { CONFIG, worldOf } from './config.js';
import { JUNK, VEG } from './scene/models.js';
import { buildPath, pathFeatures } from './track.js';

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function goalFor(level) {
  if (level % 5 === 0) return 'boss';
  if (level === 1) return 'smash';
  if (level === 2) return 'squeeze';
  if (level === 3) return 'scale';
  const cycle = ['smash', 'squeeze', 'smash', 'scale', 'squeeze', 'scale', 'smash', 'squeeze'];
  return cycle[(level * 7 + 3) % cycle.length];
}

export function bossWeight(level) {
  const idx = Math.floor(level / 5);
  return Math.min(260, 105 + idx * 14);
}

const HALF = CONFIG.TRACK_W / 2;

export function generateLevel(level) {
  const R = rng(level * 7919 + 13);
  const pick = (arr) => arr[Math.floor(R() * arr.length)];
  const rr = (a, b) => a + R() * (b - a);
  const ri = (a, b) => Math.floor(rr(a, b + 1));

  const goal = goalFor(level);
  const length = 330 + Math.min(260, level * 9);
  const speed = 12.5 + Math.min(5.5, (level - 1) * 0.14);
  const spec = {
    level,
    length,
    speed,
    theme: worldOf(level),
    goal: { type: goal, target: 0 },
    items: [],
    coins: [],
    gates: [],
    walls: [],
    balls: [],
    hammers: [],
    gaps: [],
    pads: [],
    ramps: [],
    powers: [],
    keys: [],
  };
  if (goal === 'scale') spec.goal.target = 5 * ri(16, Math.min(40, 20 + level)); // 80..200, gentler early on
  if (goal === 'boss') spec.goal.target = bossWeight(level);

  const has = (lvl) => level >= lvl;
  const goodSign = goal === 'squeeze' ? -1 : 1; // scale goal decides at runtime

  // --- section builders --------------------------------------------------------
  const food = (kind, x, d, y = 0) => spec.items.push({ k: kind, x, d, y });
  const junk = () => pick(JUNK);
  const veg = () => pick(VEG);
  const coin = (x, d, y = 0.9) => spec.coins.push({ x, d, y });

  const S = {
    line(d) {
      const x = pick([-2.6, -1.3, 0, 1.3, 2.6]);
      const isJunk = R() < 0.5;
      const n = ri(5, 8);
      const k = isJunk ? junk() : veg();
      for (let i = 0; i < n; i++) food(k, x, d + i * 2.3);
      return n * 2.3 + 6;
    },
    split(d) {
      const n = ri(5, 8);
      const left = R() < 0.5;
      const kj = junk();
      const kv = veg();
      for (let i = 0; i < n; i++) {
        food(kj, left ? -2.2 : 2.2, d + i * 2.3);
        food(kv, left ? 2.2 : -2.2, d + i * 2.3);
      }
      return n * 2.3 + 6;
    },
    zigzag(d) {
      const n = ri(8, 12);
      const k = R() < 0.5 ? junk() : veg();
      const ph = R() * 6;
      for (let i = 0; i < n; i++) food(k, Math.sin(i * 0.55 + ph) * 2.8, d + i * 2.0);
      return n * 2 + 6;
    },
    row(d) {
      // a full row across the track - like a wall of snacks
      const mixed = R() < 0.55;
      const kj = junk();
      const kv = veg();
      const rows = ri(1, 3);
      for (let r = 0; r < rows; r++)
        for (let i = 0; i < 5; i++) {
          const k = mixed ? ((i + r) % 2 === 0 ? kj : kv) : r % 2 === 0 ? kj : kv;
          food(k, -3.2 + i * 1.6, d + r * 3.2);
        }
      return rows * 3.2 + 7;
    },
    pyramid(d) {
      const x = pick([-2.2, 0, 2.2]);
      const k = R() < 0.6 ? junk() : veg();
      food(k, x - 0.55, d);
      food(k, x + 0.55, d);
      food(k, x, d, 0.75);
      const k2 = k === 'burger' || JUNK.includes(k) ? veg() : junk();
      const x2 = x === 0 ? pick([-2.6, 2.6]) : -x;
      food(k2, x2 - 0.55, d + 1);
      food(k2, x2 + 0.55, d + 1);
      food(k2, x2, d + 1, 0.75);
      return 9;
    },
    coins(d) {
      const x = pick([-2.6, -1.3, 0, 1.3, 2.6]);
      const n = ri(6, 10);
      for (let i = 0; i < n; i++) coin(x, d + i * 1.7);
      return n * 1.7 + 4;
    },
    gate(d) {
      spec.gates.push({ d: d + 2, opts: gateOptions(), mystery: false });
      // lead-in food to tempt
      return 16;
    },
    gate2(d) {
      // gate gauntlet: two quick decisions in a row
      spec.gates.push({ d: d + 2, opts: gateOptions(), mystery: false });
      spec.gates.push({ d: d + 15, opts: gateOptions(), mystery: false });
      for (let i = 0; i < 4; i++) coin(pick([-2.6, 0, 2.6]), d + 6 + i * 1.6);
      return 29;
    },
    gate1(d) {
      // tutorial gates: both sides help, bigger is better
      const o = pick([
        [{ op: '+', v: 10 }, { op: '+', v: 25 }],
        [{ op: '+', v: 15 }, { op: 'x', v: 2 }],
        [{ op: 'x', v: 2 }, { op: '+', v: 5 }],
        [{ op: '+', v: 30 }, { op: '+', v: 10 }],
      ]).map((x) => ({ ...x }));
      spec.gates.push({ d: d + 2, opts: o, mystery: false });
      return 16;
    },
    wall(d) {
      const leftOpen = R() < 0.5;
      const base = goal === 'squeeze' ? 45 : 60;
      const req = Math.round((base + Math.min(140, level * 4) + ri(-10, 30)) / 5) * 5;
      spec.walls.push({ d: d + 3, x0: leftOpen ? -HALF + 2.6 : -HALF, x1: leftOpen ? HALF : HALF - 2.6, req });
      // reward coins behind the wall
      const cx = leftOpen ? 1.2 : -1.2;
      for (let i = 0; i < 5; i++) coin(cx, d + 6 + i * 1.6);
      return 16;
    },
    balls(d) {
      const n = level > 14 && R() < 0.5 ? 2 : 1;
      for (let i = 0; i < n; i++) spec.balls.push({ d: d + 4 + i * 9, x: 0, amp: rr(2.2, 3.0), freq: rr(1.1, 1.8), phase: R() * 6 });
      for (let i = 0; i < 4; i++) coin(pick([-2.6, 2.6]), d + 2 + i * 3);
      return 10 + n * 9;
    },
    hammer(d) {
      spec.hammers.push({ d: d + 4, phase: R() * 6, speed: rr(1.6, 2.3) });
      for (let i = 0; i < 4; i++) food(R() < 0.5 ? junk() : veg(), pick([-2.8, 2.8]), d + 1 + i * 2.2);
      return 14;
    },
    gap(d) {
      const x = pick([-1.6, 0, 1.6]);
      const w = rr(1.15, 1.7);
      spec.gaps.push({ d: d + 4, x, w });
      return 13;
    },
    pads(d) {
      const len = ri(14, 22);
      const gymLeft = R() < 0.5;
      spec.pads.push({ d, len, x0: gymLeft ? -HALF : 0.15, x1: gymLeft ? -0.15 : HALF, kind: 'gym' });
      spec.pads.push({ d, len, x0: gymLeft ? 0.15 : -HALF, x1: gymLeft ? HALF : -0.15, kind: 'buffet' });
      return len + 7;
    },
    ramp(d) {
      const x = pick([-2.2, 0, 2.2]);
      spec.ramps.push({ d: d + 2, x });
      // airborne coin arc
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        coin(x, d + 6 + i * 2.2, 1.2 + Math.sin(t * Math.PI) * 4.2);
      }
      return 30;
    },
    power(d) {
      spec.powers.push({ d: d + 2, x: pick([-2.2, 0, 2.2]), kind: R() < 0.6 ? 'board' : 'magnet' });
      for (let i = 0; i < 8; i++) coin(pick([-2.8, -1.4, 0, 1.4, 2.8]), d + 8 + i * 2.2);
      return 24;
    },
  };

  function gateOptions() {
    const s = Math.min(1.8, 1 + level * 0.03);
    const add = (v) => Math.round((v * s) / 5) * 5;
    const variants = [
      [{ op: '+', v: add(20) }, { op: '-', v: add(15) }],
      [{ op: '+', v: add(30) }, { op: '-', v: add(25) }],
      [{ op: 'x', v: 2 }, { op: '÷', v: 2 }],
      [{ op: '+', v: add(15) }, { op: 'x', v: 2 }],
      [{ op: '-', v: add(15) }, { op: '÷', v: 2 }],
      [{ op: '+', v: add(40) }, { op: '-', v: add(10) }],
      [{ op: '-', v: add(35) }, { op: '+', v: add(10) }],
    ];
    if (has(9) && level !== 10) variants.push([{ op: 'x', v: 3 }, { op: '-', v: add(30) }], [{ op: '÷', v: 3 }, { op: '+', v: add(25) }]);
    let o = pick(variants).map((x) => ({ ...x }));
    if (R() < 0.5) o.reverse();
    // three-way gates later on
    if (level >= 10 && R() < 0.3) o.splice(1, 0, goodSign > 0 ? { op: '+', v: add(10) } : { op: '-', v: add(10) });
    // mystery
    if (has(13) && R() < 0.25) o[Math.floor(R() * o.length)] = { op: '?', v: 0 };
    return o;
  }

  // --- assemble -------------------------------------------------------------------
  const pool = [];
  const add = (name, w) => {
    for (let i = 0; i < w; i++) pool.push(name);
  };
  if (goal === 'smash' || goal === 'boss') {
    add('line', 3);
    add('row', 3);
    add('pyramid', 2);
    add('zigzag', 2);
    add('split', 2);
  } else if (goal === 'squeeze') {
    add('line', 3);
    add('row', 3);
    add('pyramid', 2);
    add('zigzag', 2);
    add('split', 3);
  } else {
    add('line', 2);
    add('row', 2);
    add('split', 4);
    add('zigzag', 2);
    add('pyramid', 1);
  }
  add('coins', 2);
  if (has(2)) add('gate', 6);
  if (has(4)) add('gate2', 2);
  if (has(3)) add('wall', goal === 'smash' || goal === 'boss' ? 3 : 2);
  if (has(4)) add('balls', 2);
  if (has(7)) add('pads', 2);
  if (has(8)) add('power', 1);
  if (has(9)) add('ramp', 2);
  if (has(11)) add('hammer', 2);
  if (has(12)) add('gap', goal === 'squeeze' ? 3 : 1);

  let d = 22;
  let lastKind = '';
  let sinceGate = 0;
  // level 1: hand-tuned, food only, readable
  if (level === 1) {
    const seq = ['row', 'gate1', 'line', 'coins', 'pyramid', 'gate1', 'zigzag', 'row', 'gate1', 'pyramid', 'coins', 'split', 'row', 'gate1', 'line', 'row'];
    let i = 0;
    while (d < length - 20) {
      const k = seq[i++ % seq.length];
      d += S[k](d);
    }
  } else {
    while (d < length - 22) {
      let k = pick(pool);
      let guard = 0;
      while ((k === lastKind && guard++ < 5) || ((k === 'gate' || k === 'gate2') && sinceGate < 22 && guard++ < 8)) k = pick(pool);
      if (has(2) && sinceGate > 48) k = 'gate';
      const used = S[k](d);
      if (k === 'gate' || k === 'gate2') sinceGate = 0;
      else sinceGate += used;
      lastKind = k;
      d += used;
    }
  }
  // ensure a gate right before the finish for a last-second decision
  if (has(2)) spec.gates.push({ d: length - 12, opts: gateOptions() });
  else S.gate1(length - 14);

  // terrain: hills, dips and left/right wiggles (flat & straight at start and finish)
  const RP = rng(level * 31337 + 7);
  spec.path = buildPath(length, pathFeatures(level, length, RP));

  // keys for the Key Chest Room (3 keys = bonus room)
  const nKeys = level % 4 === 2 ? 2 : 1;
  for (let i = 0; i < nKeys; i++) {
    for (let tries = 0; tries < 20; tries++) {
      const kd = length * (0.3 + R() * 0.55);
      const kx = pick([-2.4, 0, 2.4]);
      const bad = spec.walls.some((w) => Math.abs(kd - w.d) < 3) || spec.gates.some((g) => Math.abs(kd - g.d) < 3) || spec.gaps.some((g) => Math.abs(kd - g.d) < 3) || spec.keys.some((k) => Math.abs(kd - k.d) < 25);
      if (!bad) {
        spec.keys.push({ d: kd, x: kx });
        break;
      }
    }
  }
  // clean overlaps: drop food/coins that sit inside walls, gaps or too close to gates
  const blocked = (x, dd) =>
    spec.walls.some((w) => Math.abs(dd - w.d) < 1.6 && x > w.x0 - 0.5 && x < w.x1 + 0.5) ||
    spec.gaps.some((g) => Math.abs(dd - g.d) < 1.8) ||
    spec.gates.some((g) => Math.abs(dd - g.d) < 1.4) ||
    spec.ramps.some((r) => dd > r.d - 1.5 && dd < r.d + 2.5 && Math.abs(x - r.x) < 1.6) ||
    spec.pads.some((p) => dd > p.d - 1 && dd < p.d + p.len + 1) ||
    spec.keys.some((k) => Math.abs(dd - k.d) < 1.2 && Math.abs(x - k.x) < 1.2);
  spec.items = spec.items.filter((it) => it.d < length - 4 && !blocked(it.x, it.d));
  spec.coins = spec.coins.filter((c) => c.d < length - 4 && (c.y > 2 || !blocked(c.x, c.d)));
  spec.items.sort((a, b) => a.d - b.d);
  spec.coins.sort((a, b) => a.d - b.d);
  spec.gates.sort((a, b) => a.d - b.d);
  return spec;
}

// how a gate op changes weight
export function applyOp(w, o) {
  switch (o.op) {
    case '+':
      return w + o.v;
    case '-':
      return w - o.v;
    case 'x':
      return w * o.v;
    case '÷':
      return w / o.v;
    default:
      return w;
  }
}
export function rollMystery(R = Math.random) {
  const opts = [
    { op: '+', v: 40 },
    { op: '-', v: 30 },
    { op: 'x', v: 2 },
    { op: '÷', v: 2 },
    { op: '+', v: 60 },
    { op: '-', v: 50 },
  ];
  return opts[Math.floor(R() * opts.length)];
}
