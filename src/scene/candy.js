// ---------------------------------------------------------------------------
// Dessert-world textures and helpers (all procedural, cached per theme):
// biscuit-tile deck with sprinkles, layered cake side with icing drips,
// candy-cane stripes and lollipop swirls.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { roundRect } from './materials.js';

const cache = new Map();
let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}
function tex(c, { repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  return t;
}
const shade = (hex, k) => {
  const c = new THREE.Color(hex);
  const hsl = {};
  c.getHSL(hsl);
  c.setHSL(hsl.h, Math.min(1, hsl.s * (k < 1 ? 1.08 : 0.95)), Math.max(0, Math.min(1, hsl.l * k)));
  return '#' + c.getHexString();
};

export const SPRINKLES = ['#ff5fa2', '#ffd23f', '#3ddc97', '#5ac8fa', '#b69cff', '#ff8c42', '#ffffff'];

// Deck: u spans the deck width once, v repeats every 2 bands (one band per stripe colour).
// Each band holds a row of soft "biscuit" tiles with bevels and a few sprinkles.
export function deckTexture(theme) {
  const key = 'deck:' + theme.name;
  if (cache.has(key)) return cache.get(key);
  seed = 11;
  const W = 512;
  const H = 512;
  const [c, g] = canvas(W, H);
  const cols = 5;
  const tw = W / cols;
  const th = H / 4;
  for (let row = 0; row < 4; row++) {
    const base = row < 2 ? theme.stripeA : theme.stripeB;
    g.fillStyle = shade(base, 0.9);
    g.fillRect(0, row * th, W, th);
    for (let col = 0; col < cols; col++) {
      const x = col * tw + 5;
      const y = row * th + 5;
      const w = tw - 10;
      const h = th - 10;
      const r = 16;
      // bevel: light top-left, darker bottom-right, flat centre
      const grad = g.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, shade(base, 1.07));
      grad.addColorStop(0.5, base);
      grad.addColorStop(1, shade(base, 0.94));
      g.fillStyle = grad;
      roundRect(g, x, y, w, h, r);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.55)';
      g.lineWidth = 3;
      roundRect(g, x + 4, y + 4, w - 8, h - 8, r - 4);
      g.stroke();
      // a few small sprinkles (kept subtle so they never read as pickups)
      const n = 1 + Math.floor(rnd() * 3);
      for (let i = 0; i < n; i++) {
        const sx = x + 14 + rnd() * (w - 28);
        const sy = y + 14 + rnd() * (h - 28);
        const a = rnd() * Math.PI;
        g.save();
        g.translate(sx, sy);
        g.rotate(a);
        g.globalAlpha = 0.7;
        g.fillStyle = SPRINKLES[Math.floor(rnd() * (SPRINKLES.length - 1))];
        roundRect(g, -5, -2, 10, 4, 2);
        g.fill();
        g.restore();
      }
    }
  }
  // soft speckle
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '120,90,140'},${0.05 + rnd() * 0.05})`;
    g.fillRect(rnd() * W, rnd() * H, 2, 2);
  }
  const t = tex(c);
  t.wrapS = THREE.ClampToEdgeWrapping;
  cache.set(key, t);
  return t;
}

// Cake side: v = 0 bottom .. 1 top, u repeats along the track.
export function sideTexture(theme) {
  const key = 'side:' + theme.name;
  if (cache.has(key)) return cache.get(key);
  seed = 23;
  const W = 512;
  const H = 256;
  const [c, g] = canvas(W, H);
  const icing = theme.icing || '#fff6fb';
  const sponge = theme.sponge || '#f3c48a';
  const jam = theme.jam || '#ff6f9c';
  const cream = theme.cream || '#fffaf0';
  // layers (from the top of the canvas = top of the cake)
  const band = (y0, y1, col) => {
    g.fillStyle = col;
    g.fillRect(0, y0, W, y1 - y0);
  };
  band(0, H, sponge);
  band(H * 0.5, H * 0.56, jam);
  band(H * 0.56, H * 0.62, cream);
  band(H * 0.8, H, shade(sponge, 0.86));
  // sponge pores
  for (let i = 0; i < 1400; i++) {
    const y = H * 0.25 + rnd() * H * 0.75;
    if (y > H * 0.5 && y < H * 0.62) continue;
    g.fillStyle = `rgba(110,60,20,${0.08 + rnd() * 0.12})`;
    g.beginPath();
    g.arc(rnd() * W, y, 1 + rnd() * 2.2, 0, Math.PI * 2);
    g.fill();
  }
  // icing with drips (seamless horizontally)
  g.fillStyle = icing;
  g.fillRect(0, 0, W, H * 0.2);
  for (let i = 0; i < 14; i++) {
    const x = (i / 14) * W + rnd() * 20;
    const len = H * (0.06 + rnd() * 0.28);
    const r = 9 + rnd() * 9;
    for (const ox of [-W, 0, W]) {
      g.beginPath();
      g.moveTo(ox + x - r, H * 0.18);
      g.lineTo(ox + x - r, H * 0.2 + len);
      g.arc(ox + x, H * 0.2 + len, r, Math.PI, 0, true);
      g.lineTo(ox + x + r, H * 0.18);
      g.fill();
    }
  }
  // icing gloss line
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.fillRect(0, H * 0.035, W, 4);
  // icing scallops between drips
  for (let x = 0; x < W; x += 32) {
    g.beginPath();
    g.arc(x + 16, H * 0.2, 16, 0, Math.PI);
    g.fillStyle = icing;
    g.fill();
  }
  const t = tex(c);
  cache.set(key, t);
  return t;
}

// diagonal stripes; on a TubeGeometry / Cylinder they wrap into a candy-cane helix
export function caneTexture(a = '#ffffff', b = '#ff4d6d') {
  const key = 'cane:' + a + b;
  if (cache.has(key)) return cache.get(key);
  const S = 128;
  const [c, g] = canvas(S, S);
  g.fillStyle = a;
  g.fillRect(0, 0, S, S);
  g.fillStyle = b;
  for (let k = -2; k < 4; k++) {
    g.beginPath();
    g.moveTo(k * 64, 0);
    g.lineTo(k * 64 + 32, 0);
    g.lineTo(k * 64 + 32 + S, S);
    g.lineTo(k * 64 + S, S);
    g.closePath();
    g.fill();
  }
  // soft gloss band
  const gr = g.createLinearGradient(0, 0, 0, S);
  gr.addColorStop(0, 'rgba(255,255,255,0)');
  gr.addColorStop(0.45, 'rgba(255,255,255,0.18)');
  gr.addColorStop(0.55, 'rgba(255,255,255,0.18)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  const t = tex(c, { aniso: 4 });
  cache.set(key, t);
  return t;
}

// lollipop swirl (circle texture)
export function swirlTexture(a = '#ff5fa2', b = '#ffffff') {
  const key = 'swirl:' + a + b;
  if (cache.has(key)) return cache.get(key);
  const S = 256;
  const [c, g] = canvas(S, S);
  g.translate(S / 2, S / 2);
  g.fillStyle = b;
  g.beginPath();
  g.arc(0, 0, S / 2, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = a;
  for (let arm = 0; arm < 3; arm++) {
    g.beginPath();
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const ang = arm * ((Math.PI * 2) / 3) + t * Math.PI * 3.2;
      const r = t * (S / 2);
      g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
    }
    for (let i = 60; i >= 0; i--) {
      const t = i / 60;
      const ang = arm * ((Math.PI * 2) / 3) + t * Math.PI * 3.2 + 0.55;
      const r = t * (S / 2);
      g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
    }
    g.closePath();
    g.fill();
  }
  const t = tex(c, { repeat: false, aniso: 4 });
  cache.set(key, t);
  return t;
}

// Tube along a curve whose radius pulses (piped icing / bead trim)
export function beadTube(curve, segments, radius, { beads = 1.6, depth = 0.25, radial = 10 } = {}) {
  const g = new THREE.TubeGeometry(curve, segments, radius, radial, false);
  const pos = g.attributes.position;
  const len = curve.getLength();
  const P = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, P);
    const s = t * len;
    const k = 1 - depth + depth * Math.abs(Math.sin((s / beads) * Math.PI));
    for (let j = 0; j <= radial; j++) {
      const idx = i * (radial + 1) + j;
      v.fromBufferAttribute(pos, idx).sub(P).multiplyScalar(k).add(P);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return g;
}

// gate "force field": white with an alpha gradient (denser at the top) and soft diagonal sheen;
// tinted by the material colour
export function gateFieldTexture() {
  const key = 'field';
  if (cache.has(key)) return cache.get(key);
  const [c, g] = canvas(128, 256);
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(255,255,255,0.85)');
  gr.addColorStop(0.55, 'rgba(255,255,255,0.45)');
  gr.addColorStop(1, 'rgba(255,255,255,0.2)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 256);
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = 'rgba(255,255,255,0.18)';
  for (let k = -4; k < 8; k++) {
    g.beginPath();
    g.moveTo(k * 40, 256);
    g.lineTo(k * 40 + 14, 256);
    g.lineTo(k * 40 + 14 + 128, 0);
    g.lineTo(k * 40 + 128, 0);
    g.closePath();
    g.fill();
  }
  // bright rim
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(255,255,255,0.9)';
  g.fillRect(0, 0, 128, 6);
  const t = tex(c, { repeat: false, aniso: 4 });
  cache.set(key, t);
  return t;
}

// soft rounded glow blob (floor highlight under gates / pickups)
export function glowTexture() {
  const key = 'glow';
  if (cache.has(key)) return cache.get(key);
  const [c, g] = canvas(128, 128);
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.5, 'rgba(255,255,255,0.55)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  const t = tex(c, { repeat: false, aniso: 1 });
  cache.set(key, t);
  return t;
}
