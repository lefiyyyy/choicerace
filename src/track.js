// ---------------------------------------------------------------------------
// Track path: hills, dips and left/right wiggles.
// Gameplay stays in "track space" (d = distance along the track, x = lateral
// offset from the centre line); this module maps track space to the world.
// The path is flat and straight at the start pad and for the whole finish zone.
// ---------------------------------------------------------------------------
const STEP = 0.5;
const D0 = -30;

function bump(t) {
  // smooth 0 -> 1 -> 0 with zero slope at both ends
  return 0.5 * (1 - Math.cos(t * Math.PI * 2));
}

// features: [{kind:'hill'|'curve', d, len, amp}]
export function buildPath(length, features, extra = 140) {
  const n = Math.ceil((length + extra - D0) / STEP) + 2;
  const xo = new Float32Array(n);
  const h = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const d = D0 + i * STEP;
    for (const f of features) {
      if (d <= f.d || d >= f.d + f.len) continue;
      const t = (d - f.d) / f.len;
      if (f.kind === 'hill') h[i] += f.amp * bump(t);
      else if (f.kind === 'curve') xo[i] += f.amp * bump(t);
      else if (f.kind === 'wiggle') xo[i] += f.amp * Math.sin(t * Math.PI * 2) * Math.sin(t * Math.PI);
    }
  }
  return { xo, h, n, features };
}

const out = { x: 0, y: 0, dx: 0, dy: 0 };
// centre offset, height and their slopes at distance d
export function pathAt(path, d) {
  if (!path) {
    out.x = out.y = out.dx = out.dy = 0;
    return out;
  }
  const f = (d - D0) / STEP;
  let i = Math.floor(f);
  if (i < 0) i = 0;
  if (i > path.n - 2) i = path.n - 2;
  const k = Math.max(0, Math.min(1, f - i));
  out.x = path.xo[i] + (path.xo[i + 1] - path.xo[i]) * k;
  out.y = path.h[i] + (path.h[i + 1] - path.h[i]) * k;
  out.dx = (path.xo[i + 1] - path.xo[i]) / STEP;
  out.dy = (path.h[i + 1] - path.h[i]) / STEP;
  return out;
}

// world position of track-space point (x lateral, d along, y above the deck)
export function toWorld(path, x, d, y, target) {
  const p = pathAt(path, d);
  const n = Math.sqrt(1 + p.dx * p.dx);
  target.x = p.x + x / n;
  target.y = p.y + y;
  target.z = -d + (x * p.dx) / n;
  return target;
}

// yaw (rotation.y) that lines an object's local X axis up with the track's lateral axis
export function yawAt(path, d) {
  return -Math.atan(pathAt(path, d).dx);
}
export function pitchAt(path, d) {
  return Math.atan(pathAt(path, d).dy);
}
export function heightAt(path, d) {
  return pathAt(path, d).y;
}

// generate the terrain features for a level (deterministic via R)
export function pathFeatures(level, length, R) {
  const F = [];
  const lo = 34;
  const hi = length - 34;
  if (hi <= lo + 40) return F;
  const lvlK = Math.min(1, (level - 1) / 12);
  // lateral wiggles / bends, one after another
  let d = lo + R() * 15;
  let sign = R() < 0.5 ? -1 : 1;
  while (d < hi - 50) {
    const len = 55 + R() * 45;
    if (d + len > hi) break;
    const wiggle = R() < 0.35 + 0.2 * lvlK;
    const amp = (wiggle ? 2.6 + R() * 1.6 : 3.2 + R() * 2.6) * (0.95 + 0.35 * lvlK) * sign;
    F.push({ kind: wiggle ? 'wiggle' : 'curve', d, len, amp });
    sign = -sign;
    d += len + 8 + R() * 30;
  }
  // hills and dips
  d = lo + 10 + R() * 25;
  while (d < hi - 40) {
    const len = 38 + R() * 34;
    if (d + len > hi) break;
    const dip = level >= 2 && R() < 0.33;
    const amp = dip ? -(0.9 + R() * 0.6) : (1.8 + R() * 1.6) * (1.0 + 0.45 * lvlK);
    F.push({ kind: 'hill', d, len, amp });
    d += len + 6 + R() * 30;
  }
  return F;
}
