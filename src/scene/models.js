// Procedural low-poly models built from primitives, merged into single
// vertex-coloured geometries so each item type is one instanced draw call.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();

function part(geo, color, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] } = {}) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.deleteAttribute('uv');
  _e.set(r[0], r[1], r[2]);
  _q.setFromEuler(_e);
  _s.set(s[0], s[1], s[2]);
  _p.set(p[0], p[1], p[2]);
  _m.compose(_p, _q, _s);
  g.applyMatrix4(_m);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function build(parts) {
  const g = mergeGeometries(parts, false);
  g.computeBoundingSphere();
  return g;
}

// seeded jitter so models are identical every run
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const sph = (r, ws = 16, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cyl = (rt, rb, h, seg = 20) => new THREE.CylinderGeometry(rt, rb, h, seg);

export const MODELS = {};

export function buildModels() {
  seed = 7;
  // --- BURGER ---
  {
    const p = [];
    p.push(part(cyl(0.42, 0.38, 0.16, 24), '#e99a45', { p: [0, 0.08, 0] }));
    p.push(part(cyl(0.47, 0.47, 0.05, 10), '#62cf45', { p: [0, 0.18, 0], r: [0, 0.3, 0] }));
    p.push(part(cyl(0.45, 0.45, 0.13, 24), '#6a3418', { p: [0, 0.26, 0] }));
    p.push(part(new THREE.BoxGeometry(0.72, 0.035, 0.72), '#ffcd2b', { p: [0, 0.34, 0], r: [0, Math.PI / 4, 0] }));
    p.push(part(cyl(0.42, 0.42, 0.05, 20), '#ff4b3a', { p: [0, 0.38, 0] }));
    const top = new THREE.SphereGeometry(0.45, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    p.push(part(top, '#f3a64c', { p: [0, 0.4, 0], s: [1, 0.72, 1] }));
    for (let i = 0; i < 9; i++) {
      const a = rnd() * Math.PI * 2;
      const rr = 0.12 + rnd() * 0.22;
      const y = 0.4 + Math.sqrt(Math.max(0, 0.45 * 0.45 - rr * rr)) * 0.72;
      p.push(part(sph(0.028, 6, 4), '#fff4d8', { p: [Math.cos(a) * rr, y, Math.sin(a) * rr], s: [1, 0.6, 1.6], r: [0, a, 0] }));
    }
    MODELS.burger = build(p);
  }
  // --- DONUT --- (stands up like a wheel, icing facing camera side)
  {
    const p = [];
    p.push(part(new THREE.TorusGeometry(0.27, 0.14, 12, 28), '#e7a65a', {}));
    p.push(part(new THREE.TorusGeometry(0.27, 0.142, 12, 28), '#ff7ac0', { p: [0, 0, 0.045], s: [1.02, 1.02, 0.62] }));
    const cols = ['#ffffff', '#ffe14d', '#59d8ff', '#7cf07c', '#b07cff'];
    for (let i = 0; i < 16; i++) {
      const a = rnd() * Math.PI * 2;
      const rr = 0.2 + rnd() * 0.15;
      p.push(part(new THREE.BoxGeometry(0.06, 0.016, 0.016), cols[i % cols.length], { p: [Math.cos(a) * rr, Math.sin(a) * rr, 0.135], r: [0, 0, rnd() * 3] }));
    }
    MODELS.donut = build(p);
  }
  // --- PIZZA SLICE ---
  {
    const p = [];
    p.push(part(cyl(0.5, 0.5, 0.07, 3), '#ffd257', { p: [0, 0, 0], s: [0.62, 1, 1], r: [0, Math.PI / 2, 0] }));
    p.push(part(new THREE.CapsuleGeometry(0.07, 0.48, 4, 8), '#d6863a', { p: [-0.25, 0.02, 0], r: [Math.PI / 2, 0, 0] }));
    p.push(part(cyl(0.07, 0.07, 0.02, 14), '#e2343a', { p: [0, 0.045, 0.06] }));
    p.push(part(cyl(0.06, 0.06, 0.02, 14), '#e2343a', { p: [-0.12, 0.045, -0.12] }));
    p.push(part(cyl(0.055, 0.055, 0.02, 14), '#e2343a', { p: [0.12, 0.045, -0.02] }));
    p.push(part(cyl(0.05, 0.05, 0.02, 14), '#e2343a', { p: [-0.1, 0.045, 0.16] }));
    p.push(part(sph(0.03, 6, 4), '#4fbf45', { p: [0.05, 0.05, -0.1] }));
    p.push(part(sph(0.03, 6, 4), '#4fbf45', { p: [-0.05, 0.05, 0.12] }));
    MODELS.pizza = build(p);
  }
  // --- FRIES ---
  {
    const p = [];
    for (let i = 0; i < 9; i++) {
      const x = (rnd() - 0.5) * 0.26;
      const z = (rnd() - 0.5) * 0.14;
      p.push(part(new THREE.BoxGeometry(0.055, 0.42, 0.055), '#ffd84a', { p: [x, 0.36 + rnd() * 0.08, z], r: [(rnd() - 0.5) * 0.4, 0, (rnd() - 0.5) * 0.5] }));
    }
    p.push(part(cyl(0.24, 0.17, 0.38, 4), '#ff3b48', { p: [0, 0.19, 0], r: [0, Math.PI / 4, 0] }));
    p.push(part(new THREE.BoxGeometry(0.16, 0.12, 0.02), '#ffd23f', { p: [0, 0.2, 0.152] }));
    MODELS.fries = build(p);
  }
  // --- BROCCOLI ---
  {
    const p = [];
    p.push(part(cyl(0.08, 0.12, 0.38, 10), '#a6e86e', { p: [0, 0.19, 0] }));
    p.push(part(cyl(0.04, 0.05, 0.2, 8), '#a6e86e', { p: [0.1, 0.36, 0], r: [0, 0, -0.6] }));
    p.push(part(cyl(0.04, 0.05, 0.2, 8), '#a6e86e', { p: [-0.1, 0.36, 0], r: [0, 0, 0.6] }));
    const blobs = [[0, 0.55, 0, 0.22], [0.17, 0.47, 0.05, 0.17], [-0.17, 0.47, 0.05, 0.17], [0.08, 0.5, -0.13, 0.16], [-0.09, 0.49, -0.12, 0.16], [0, 0.45, 0.16, 0.15]];
    blobs.forEach(([x, y, z, r], i) => p.push(part(sph(r, 12, 9), i % 2 ? '#2f9e4a' : '#38b453', { p: [x, y, z] })));
    MODELS.broccoli = build(p);
  }
  // --- APPLE ---
  {
    const p = [];
    p.push(part(sph(0.3, 20, 14), '#ff3d5a', { p: [0, 0.3, 0], s: [1, 0.92, 1] }));
    p.push(part(sph(0.07, 8, 6), '#ff9aa8', { p: [0.12, 0.42, 0.2], s: [1, 0.6, 0.4] }));
    p.push(part(cyl(0.02, 0.025, 0.14, 6), '#6b3a1e', { p: [0, 0.6, 0], r: [0, 0, 0.2] }));
    p.push(part(sph(0.08, 8, 6), '#4fd05a', { p: [0.08, 0.62, 0], s: [1.3, 0.35, 0.7], r: [0, 0, 0.4] }));
    MODELS.apple = build(p);
  }
  // --- CARROT --- (leaning, so it never reads as an ice-cream cone)
  {
    const p = [];
    p.push(part(new THREE.ConeGeometry(0.13, 0.7, 12), '#ff7a12', { p: [0.05, 0.36, 0], r: [Math.PI, 0, 0.75] }));
    for (let i = 0; i < 3; i++) p.push(part(new THREE.TorusGeometry(0.1 - i * 0.025, 0.012, 4, 12), '#e0600a', { p: [0.08 - i * 0.12, 0.4 + i * 0.12 - 0.12, 0], r: [Math.PI / 2, 0.75, 0] }));
    for (let i = 0; i < 4; i++) p.push(part(new THREE.ConeGeometry(0.04, 0.34, 6), i % 2 ? '#3db54a' : '#55d062', { p: [-0.2 - i * 0.02, 0.66 + (i % 2) * 0.03, (i - 1.5) * 0.04], r: [(i - 1.5) * 0.3, 0, 0.75 + (i - 1.5) * 0.25] }));
    MODELS.carrot = build(p);
  }
  // --- WATERMELON SLICE ---
  {
    const p = [];
    p.push(part(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 16, 1, false, 0, Math.PI), '#ff4f6a', { r: [0, Math.PI / 2, Math.PI / 2], p: [0, 0.05, 0] }));
    p.push(part(new THREE.CylinderGeometry(0.47, 0.47, 0.1, 16, 1, false, 0, Math.PI), '#3fbf55', { r: [0, Math.PI / 2, Math.PI / 2], p: [0, 0.04, -0.012] }));
    for (let i = 0; i < 5; i++) {
      const a = 0.4 + i * 0.55;
      p.push(part(sph(0.025, 6, 4), '#2a1740', { p: [Math.cos(a) * 0.25, 0.05 + Math.sin(a) * 0.25, 0.065], s: [0.7, 1.2, 0.5] }));
    }
    MODELS.melon = build(p);
  }
  // --- COIN ---
  {
    const p = [];
    p.push(part(cyl(0.3, 0.3, 0.07, 28), '#ffb72e', { r: [Math.PI / 2, 0, 0] }));
    p.push(part(cyl(0.23, 0.23, 0.09, 28), '#ffd84f', { r: [Math.PI / 2, 0, 0] }));
    const star = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const r = i % 2 ? 0.06 : 0.14;
      if (i === 0) star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    const sg = new THREE.ExtrudeGeometry(star, { depth: 0.11, bevelEnabled: false });
    sg.translate(0, 0, -0.055);
    p.push(part(sg, '#fff3b0', {}));
    MODELS.coin = build(p);
  }
  // --- KEY ---
  {
    const p = [];
    p.push(part(new THREE.TorusGeometry(0.17, 0.055, 10, 24), '#ffc93c', { p: [0, 0.22, 0] }));
    p.push(part(cyl(0.045, 0.045, 0.5, 10), '#ffc93c', { p: [0, -0.15, 0] }));
    p.push(part(new THREE.BoxGeometry(0.14, 0.06, 0.06), '#ffb72e', { p: [0.07, -0.32, 0] }));
    p.push(part(new THREE.BoxGeometry(0.1, 0.06, 0.06), '#ffb72e', { p: [0.05, -0.2, 0] }));
    p.push(part(sph(0.07, 10, 8), '#ff5fa2', { p: [0, 0.22, 0], s: [1, 1, 0.6] }));
    MODELS.key = build(p);
  }
  // --- GEM (fever / bonus) ---
  MODELS.gem = build([part(new THREE.OctahedronGeometry(0.28, 0), '#ff5fd2', { s: [1, 1.3, 1] })]);

  // --- BEACH BALL ---
  {
    const g = new THREE.SphereGeometry(1, 24, 16).toNonIndexed();
    g.deleteAttribute('uv');
    const pos = g.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const cA = new THREE.Color('#2f8cff');
    const cB = new THREE.Color('#ffffff');
    const cC = new THREE.Color('#ff4b6e');
    const cD = new THREE.Color('#ffd23f');
    for (let i = 0; i < pos.count; i += 3) {
      // per-face colour so stripes are crisp
      const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      const y = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
      const a = Math.atan2(z, x);
      const seg = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 6) % 6;
      let c = [cA, cB, cC, cB, cD, cB][seg];
      if (Math.abs(y) > 0.9) c = cB;
      for (let k = 0; k < 3; k++) c.toArray(col, (i + k) * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    MODELS.ball = g;
  }
  // --- HOVERBOARD ---
  {
    const p = [];
    p.push(part(new THREE.CapsuleGeometry(0.28, 0.9, 6, 12), '#ff5fb0', { r: [0, 0, Math.PI / 2], s: [0.35, 1, 1] }));
    p.push(part(new THREE.CapsuleGeometry(0.2, 0.7, 6, 12), '#ffffff', { p: [0, 0.07, 0], r: [0, 0, Math.PI / 2], s: [0.2, 1, 1] }));
    p.push(part(cyl(0.16, 0.16, 0.14, 14), '#2a1740', { p: [-0.62, -0.03, 0], r: [Math.PI / 2, 0, 0] }));
    p.push(part(cyl(0.16, 0.16, 0.14, 14), '#2a1740', { p: [0.62, -0.03, 0], r: [Math.PI / 2, 0, 0] }));
    p.push(part(cyl(0.08, 0.08, 0.16, 10), '#18f0ff', { p: [-0.62, -0.03, 0], r: [Math.PI / 2, 0, 0] }));
    p.push(part(cyl(0.08, 0.08, 0.16, 10), '#18f0ff', { p: [0.62, -0.03, 0], r: [Math.PI / 2, 0, 0] }));
    MODELS.board = build(p);
  }
  // --- MAGNET ---
  {
    const p = [];
    p.push(part(new THREE.TorusGeometry(0.28, 0.1, 10, 20, Math.PI), '#ff3b48', { r: [0, 0, Math.PI] }));
    p.push(part(cyl(0.1, 0.1, 0.16, 12), '#e9eef7', { p: [-0.28, 0.08, 0] }));
    p.push(part(cyl(0.1, 0.1, 0.16, 12), '#e9eef7', { p: [0.28, 0.08, 0] }));
    MODELS.magnet = build(p);
  }
  // --- CAKE PILLAR (gaps) ---
  {
    const p = [];
    const cols = ['#ff8fc7', '#fff1e0', '#8fd8ff', '#fff1e0', '#ffd96b'];
    for (let i = 0; i < 5; i++) {
      p.push(part(cyl(0.5, 0.5, 0.42, 20), cols[i], { p: [0, 0.21 + i * 0.44, 0] }));
      p.push(part(new THREE.TorusGeometry(0.47, 0.05, 6, 20), '#ffffff', { p: [0, 0.43 + i * 0.44, 0], r: [Math.PI / 2, 0, 0] }));
    }
    p.push(part(sph(0.16, 10, 8), '#ff3b5c', { p: [0, 2.35, 0] }));
    MODELS.pillar = build(p);
  }
  // --- HAMMER head (squeaky party mallet) ---
  {
    const p = [];
    p.push(part(cyl(0.55, 0.55, 1.3, 20), '#ff4b6e', { r: [0, 0, Math.PI / 2] }));
    p.push(part(cyl(0.58, 0.58, 0.16, 20), '#ffd23f', { p: [0.62, 0, 0], r: [0, 0, Math.PI / 2] }));
    p.push(part(cyl(0.58, 0.58, 0.16, 20), '#ffd23f', { p: [-0.62, 0, 0], r: [0, 0, Math.PI / 2] }));
    MODELS.hammerHead = build(p);
  }
  // --- PALM TREE + ISLAND ---
  {
    const p = [];
    p.push(part(new THREE.SphereGeometry(4, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#ffe1a1', { s: [1.3, 0.35, 1] }));
    for (let i = 0; i < 6; i++) p.push(part(cyl(0.22 - i * 0.02, 0.26 - i * 0.02, 0.9, 8), i % 2 ? '#a5683a' : '#8c5530', { p: [Math.sin(i * 0.25) * 0.3, 1.6 + i * 0.85, 0], r: [0, 0, -i * 0.06] }));
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      p.push(part(new THREE.ConeGeometry(0.5, 3.2, 4), i % 2 ? '#38c15a' : '#2ea84d', { p: [0.8 + Math.cos(a) * 1.2, 6.2, Math.sin(a) * 1.2], r: [Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25], s: [1, 1, 0.25] }));
    }
    p.push(part(sph(0.35, 8, 6), '#6b3a1e', { p: [0.9, 6.0, 0.25] }));
    p.push(part(sph(0.35, 8, 6), '#6b3a1e', { p: [0.6, 6.0, -0.3] }));
    MODELS.island = build(p);
  }
  // --- BUOY ---
  {
    const p = [];
    p.push(part(cyl(0.9, 1.1, 1.2, 14), '#ff4b6e', { p: [0, 0.4, 0] }));
    p.push(part(cyl(0.95, 0.95, 0.35, 14), '#ffffff', { p: [0, 0.6, 0] }));
    p.push(part(cyl(0.12, 0.12, 2.4, 6), '#ffffff', { p: [0, 2.0, 0] }));
    p.push(part(sph(0.35, 10, 8), '#ffd23f', { p: [0, 3.3, 0] }));
    MODELS.buoy = build(p);
  }
  // --- ICEBERG ---
  MODELS.iceberg = build([
    part(new THREE.IcosahedronGeometry(3, 0), '#f2fbff', { s: [1.4, 1.1, 1] }),
    part(new THREE.IcosahedronGeometry(2, 0), '#cfeeff', { p: [2.5, -0.5, 1], s: [1, 1.3, 1] }),
    part(new THREE.ConeGeometry(1.2, 3, 5), '#ffffff', { p: [-1, 2.8, 0] }),
  ]);
  // --- NEON PILLAR ---
  MODELS.neon = build([
    part(cyl(0.5, 0.7, 10, 6), '#241a5a', { p: [0, 5, 0] }),
    part(new THREE.TorusGeometry(1.1, 0.12, 6, 20), '#ff4fd8', { p: [0, 7, 0], r: [Math.PI / 2, 0, 0] }),
    part(new THREE.TorusGeometry(0.9, 0.12, 6, 20), '#18f0ff', { p: [0, 4.5, 0], r: [Math.PI / 2, 0, 0] }),
    part(new THREE.OctahedronGeometry(0.9, 0), '#ffe14d', { p: [0, 11, 0] }),
  ]);
  // --- PLANET ---
  MODELS.planet = build([part(sph(4, 20, 14), '#ff9fd6', {}), part(new THREE.TorusGeometry(6, 0.5, 4, 40), '#ffd36b', { r: [1.2, 0.3, 0], s: [1, 1, 0.2] }), part(sph(1.2, 10, 8), '#ffb3e0', { p: [2, 2.6, 2.3] })]);
  // --- CLOUD ---
  {
    const p = [];
    const blobs = [[0, 0, 0, 2.2], [2.2, -0.3, 0.3, 1.7], [-2.2, -0.4, 0.2, 1.6], [1, 1.1, -0.2, 1.5], [-1, 0.9, 0.4, 1.4], [3.6, -0.6, 0, 1.0], [-3.6, -0.7, 0, 0.95]];
    blobs.forEach(([x, y, z, r]) => p.push(part(sph(r, 12, 9), '#ffffff', { p: [x, y, z], s: [1, 0.8, 0.8] })));
    MODELS.cloud = build(p);
  }
  // --- SCENERY: dessert-world props for the sea and sky -----------------------------------
  // per-vertex colour by a function of the (transformed) position
  const paint = (geo, fn, { p: pp = [0, 0, 0], r = [0, 0, 0], s: ss = [1, 1, 1] } = {}) => {
    const g = part(geo, '#ffffff', { p: pp, r, s: ss });
    const pos = g.attributes.position;
    const col = g.attributes.color;
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      c.set(fn(pos.getX(i), pos.getY(i), pos.getZ(i)));
      col.setXYZ(i, c.r, c.g, c.b);
    }
    return g;
  };
  // giant inflatable pool ring (lies flat on the water)
  MODELS.floatRing = build([
    paint(new THREE.TorusGeometry(2.2, 0.85, 16, 48), (x, y) => (Math.floor(((Math.atan2(y, x) + Math.PI) / (Math.PI * 2)) * 8) % 2 ? '#ff7ab8' : '#ffffff'), { r: [-Math.PI / 2, 0, 0] }),
  ]);
  // giant rubber duck (faces +x)
  MODELS.duck = build([
    part(sph(1.6, 24, 16), '#ffd93b', { p: [0, 0.4, 0], s: [1.35, 0.82, 1] }),
    part(new THREE.ConeGeometry(0.7, 1.3, 14), '#ffd93b', { p: [-1.9, 1.1, 0], r: [0, 0, 0.9] }),
    part(sph(1.0, 22, 16), '#ffd93b', { p: [1.25, 1.85, 0] }),
    part(sph(0.6, 16, 10), '#ff9a1f', { p: [2.15, 1.65, 0], s: [1.15, 0.38, 0.95] }),
    part(sph(0.17, 10, 8), '#1d1420', { p: [1.92, 2.15, 0.5] }),
    part(sph(0.17, 10, 8), '#1d1420', { p: [1.92, 2.15, -0.5] }),
    part(sph(0.06, 8, 6), '#ffffff', { p: [2.05, 2.24, 0.56] }),
    part(sph(0.06, 8, 6), '#ffffff', { p: [2.05, 2.24, -0.56] }),
    part(sph(0.9, 16, 10), '#ffcc1f', { p: [-0.2, 0.75, 1.3], s: [1.2, 0.55, 0.3], r: [0, 0, -0.25] }),
    part(sph(0.9, 16, 10), '#ffcc1f', { p: [-0.2, 0.75, -1.3], s: [1.2, 0.55, 0.3], r: [0, 0, -0.25] }),
  ]);
  // sailboat (faces +x)
  {
    const hull = paint(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), (x, y) => (y > -0.35 ? '#2f7cf6' : '#ffffff'), { s: [3.2, 1.2, 1.25] });
    const sail = new THREE.Shape();
    sail.moveTo(0, 0);
    sail.lineTo(0, 5.2);
    sail.lineTo(2.6, 0.2);
    sail.closePath();
    const jib = new THREE.Shape();
    jib.moveTo(0, 0);
    jib.lineTo(0, 4.2);
    jib.lineTo(-1.8, 0.2);
    jib.closePath();
    MODELS.sailboat = build([
      hull,
      part(new THREE.BoxGeometry(5.6, 0.25, 2.1), '#f5e6c8', { p: [0, 0.05, 0] }),
      part(cyl(0.09, 0.11, 6.4, 8), '#8c5530', { p: [0.3, 3.2, 0] }),
      part(new THREE.ShapeGeometry(sail), '#ffffff', { p: [0.45, 0.6, 0.02] }),
      part(new THREE.ShapeGeometry(sail), '#ffffff', { p: [0.45, 0.6, -0.02], r: [0, Math.PI, 0], s: [-1, 1, 1] }),
      part(new THREE.ShapeGeometry(jib), '#ff4d6d', { p: [0.2, 0.8, 0.02] }),
      part(new THREE.ShapeGeometry(jib), '#ff4d6d', { p: [0.2, 0.8, -0.02], r: [0, Math.PI, 0], s: [-1, 1, 1] }),
      part(new THREE.BoxGeometry(0.7, 0.4, 0.02), '#ffd23f', { p: [0.65, 6.3, 0] }),
    ]);
  }
  // candy lighthouse on a rock
  {
    const p = [part(new THREE.DodecahedronGeometry(3.2, 0), '#c9a27a', { p: [0, -0.8, 0], s: [1.4, 0.7, 1.4] })];
    for (let i = 0; i < 6; i++) p.push(part(cyl(1.45 - (i + 1) * 0.12, 1.45 - i * 0.12, 1.5, 20), i % 2 ? '#ffffff' : '#ff4d6d', { p: [0, 1.4 + i * 1.5, 0] }));
    p.push(part(cyl(1.0, 1.0, 0.25, 20), '#2a1740', { p: [0, 10.2, 0] }));
    p.push(part(new THREE.TorusGeometry(1.0, 0.08, 6, 24), '#2a1740', { p: [0, 10.9, 0], r: [Math.PI / 2, 0, 0] }));
    p.push(part(cyl(0.6, 0.6, 1.2, 16), '#fff3a8', { p: [0, 10.9, 0] }));
    p.push(part(new THREE.ConeGeometry(0.95, 1.2, 16), '#ff4d6d', { p: [0, 12.1, 0] }));
    p.push(part(sph(0.22, 8, 6), '#ffd23f', { p: [0, 12.8, 0] }));
    MODELS.lighthouse = build(p);
  }
  // three-tier cake island with icing drips and a cherry
  {
    const p = [];
    const tiers = [[5.2, 2.4, '#f6c48c'], [3.9, 2.1, '#ffb3cf'], [2.6, 1.8, '#f6c48c']];
    let y = -1.2;
    tiers.forEach(([r, h, c], ti) => {
      p.push(part(cyl(r, r, h, 40), c, { p: [0, y + h / 2, 0] }));
      p.push(part(cyl(r + 0.08, r + 0.08, 0.35, 40), ti === 1 ? '#ffffff' : '#ff8fbf', { p: [0, y + h - 0.1, 0] }));
      const nd = Math.round(r * 3.2);
      for (let i = 0; i < nd; i++) {
        const a = (i / nd) * Math.PI * 2 + ti;
        const dl = 0.35 + ((i * 7) % 5) * 0.12;
        p.push(part(new THREE.CapsuleGeometry(0.16, dl, 3, 8), ti === 1 ? '#ffffff' : '#ff8fbf', { p: [Math.cos(a) * (r + 0.05), y + h - 0.2 - dl / 2, Math.sin(a) * (r + 0.05)] }));
      }
      for (let i = 0; i < 10 - ti * 3; i++) {
        const a = (i / (10 - ti * 3)) * Math.PI * 2;
        p.push(part(sph(0.32, 10, 8), '#ff3b5c', { p: [Math.cos(a) * (r - 0.45), y + h + 0.22, Math.sin(a) * (r - 0.45)], s: [1, 1.2, 1] }));
      }
      y += h;
    });
    p.push(part(sph(0.75, 16, 12), '#e8173f', { p: [0, y + 0.7, 0] }));
    p.push(part(cyl(0.05, 0.07, 1.2, 6), '#3f7a2a', { p: [0.25, y + 1.6, 0], r: [0, 0, -0.4] }));
    p.push(part(sph(0.18, 8, 6), '#ffffff', { p: [-0.25, y + 1.05, 0.55] }));
    MODELS.cakeIsland = build(p);
  }
  // giant ice-cream cone stuck in the sea
  MODELS.iceCream = build([
    paint(new THREE.ConeGeometry(2.2, 7, 24, 8), (x, y, z) => ((Math.floor((Math.atan2(z, x) + Math.PI) * 4) + Math.floor(y * 1.6)) % 2 ? '#e8b46a' : '#d4964a'), { p: [0, 1.5, 0], r: [Math.PI, 0, 0] }),
    part(sph(2.4, 24, 16), '#ffb3cf', { p: [0, 5.4, 0] }),
    part(sph(2.0, 20, 14), '#fff6e8', { p: [0.4, 7.4, 0.2] }),
    part(sph(1.6, 20, 14), '#9ff0c8', { p: [-0.2, 9.0, -0.1] }),
    part(sph(0.5, 12, 8), '#e8173f', { p: [0, 10.6, 0] }),
  ]);
  // hot-air balloon (white/grey gores, tinted per instance)
  MODELS.balloon = build([
    paint(new THREE.SphereGeometry(3, 24, 16), (x, y, z) => (Math.floor(((Math.atan2(z, x) + Math.PI) / (Math.PI * 2)) * 12) % 2 ? '#ffffff' : '#c8c0d8'), { p: [0, 4, 0], s: [1, 1.15, 1] }),
    part(new THREE.ConeGeometry(2.1, 2.2, 24, 1, true), '#c8c0d8', { p: [0, 0.6, 0], r: [Math.PI, 0, 0] }),
    part(new THREE.BoxGeometry(1.0, 0.8, 1.0), '#9a6233', { p: [0, -1.3, 0] }),
    ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => part(cyl(0.03, 0.03, 1.6, 4), '#6b4a2a', { p: [a * 0.6, -0.3, b * 0.6], r: [b * 0.25, 0, -a * 0.25] })),
  ]);
  // dolphin (faces +x)
  MODELS.dolphin = build([
    paint(sph(1, 20, 14), (x, y) => (y < -0.15 ? '#eaf6ff' : '#5f9fe0'), { s: [1.7, 0.55, 0.55] }),
    part(sph(0.35, 10, 8), '#5f9fe0', { p: [1.75, -0.08, 0], s: [1.1, 0.5, 0.6] }),
    part(new THREE.ConeGeometry(0.35, 0.7, 8), '#4d8ad0', { p: [-0.1, 0.65, 0], r: [0, 0, -0.5], s: [1, 1, 0.3] }),
    part(sph(0.5, 10, 8), '#4d8ad0', { p: [-1.9, 0.05, 0.35], s: [0.7, 0.12, 0.8], r: [0, 0.5, 0] }),
    part(sph(0.5, 10, 8), '#4d8ad0', { p: [-1.9, 0.05, -0.35], s: [0.7, 0.12, 0.8], r: [0, -0.5, 0] }),
    part(sph(0.09, 8, 6), '#1d1420', { p: [1.35, 0.1, 0.38] }),
    part(sph(0.09, 8, 6), '#1d1420', { p: [1.35, 0.1, -0.38] }),
  ]);
  // seagull (faces +x, wings flap by scaling y)
  MODELS.gull = build([
    part(sph(0.3, 10, 8), '#ffffff', { s: [1.6, 0.8, 0.8] }),
    part(new THREE.BoxGeometry(0.7, 0.04, 1.5), '#ffffff', { p: [0, 0.25, 0.7], r: [0.45, 0, 0] }),
    part(new THREE.BoxGeometry(0.7, 0.04, 1.5), '#ffffff', { p: [0, 0.25, -0.7], r: [-0.45, 0, 0] }),
    part(new THREE.BoxGeometry(0.5, 0.05, 0.4), '#3a3a48', { p: [0, 0.58, 1.4], r: [0.45, 0, 0] }),
    part(new THREE.BoxGeometry(0.5, 0.05, 0.4), '#3a3a48', { p: [0, 0.58, -1.4], r: [-0.45, 0, 0] }),
    part(new THREE.ConeGeometry(0.08, 0.3, 6), '#ffb21f', { p: [0.55, 0, 0], r: [0, 0, -Math.PI / 2] }),
  ]);

  // --- CONFETTI piece & crumb (particles) ---
  MODELS.cube = new THREE.BoxGeometry(1, 1, 1);
  MODELS.puff = new THREE.IcosahedronGeometry(1, 1);
  MODELS.star = (() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const r = i % 2 ? 0.45 : 1;
      if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    return new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false });
  })();
  return MODELS;
}

export const JUNK = ['burger', 'donut', 'pizza', 'fries'];
export const VEG = ['broccoli', 'apple', 'carrot', 'melon'];
export const FOOD_COLORS = {
  burger: ['#f3a64c', '#6a3418', '#62cf45', '#ffcd2b'],
  donut: ['#ff7ac0', '#e7a65a', '#59d8ff', '#ffffff'],
  pizza: ['#ffd257', '#e2343a', '#d6863a'],
  fries: ['#ffd84a', '#ff3b48'],
  broccoli: ['#38b453', '#2f9e4a', '#a6e86e'],
  apple: ['#ff3d5a', '#4fd05a', '#ff9aa8'],
  carrot: ['#ff8a1f', '#45c24f'],
  melon: ['#ff4f6a', '#3fbf55'],
};

// treasure chests (closed / open) for menus and the key room
export function chestModel(type, open) {
  const key = `chest_${type}${open ? '_open' : ''}`;
  if (MODELS[key]) return MODELS[key];
  const C = {
    wood: ['#c07a3a', '#8a5128', '#ffd23f'],
    silver: ['#b9c6e0', '#7f8db0', '#5ac8fa'],
    gold: ['#ffc93c', '#e0a21c', '#ff5fa2'],
    key: ['#9b5cff', '#6b3ccf', '#ffd23f'],
  }[type] || ['#c07a3a', '#8a5128', '#ffd23f'];
  const p = [];
  p.push(part(new THREE.BoxGeometry(1.2, 0.62, 0.8), C[0], { p: [0, 0.31, 0] }));
  for (const x of [-0.42, 0.42]) p.push(part(new THREE.BoxGeometry(0.12, 0.64, 0.84), C[2], { p: [x, 0.31, 0] }));
  p.push(part(new THREE.BoxGeometry(1.24, 0.08, 0.84), C[1], { p: [0, 0.62, 0] }));
  const lid = [];
  lid.push(part(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 20, 1, false, 0, Math.PI), C[0], { r: [0, 0, Math.PI / 2], s: [1, 1, 1] }));
  for (const x of [-0.42, 0.42]) lid.push(part(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 20, 1, false, 0, Math.PI), C[2], { p: [x, 0, 0], r: [0, 0, Math.PI / 2] }));
  // lid hinge at the back edge (z = -0.4)
  const lidGeo = build(lid);
  if (open) {
    lidGeo.translate(0, 0, 0.4);
    lidGeo.rotateX(-1.9);
    lidGeo.translate(0, 0.66, -0.4);
  } else lidGeo.translate(0, 0.66, 0);
  p.push(lidGeo);
  p.push(part(new THREE.BoxGeometry(0.2, 0.26, 0.08), C[2], { p: [0, open ? 0.5 : 0.62, 0.42] }));
  p.push(part(sph(0.05, 8, 6), '#2a1740', { p: [0, open ? 0.48 : 0.6, 0.47] }));
  if (open) {
    p.push(part(sph(0.5, 16, 10), '#ffe680', { p: [0, 0.6, 0], s: [1, 0.35, 0.65] }));
    for (let i = 0; i < 7; i++) p.push(part(cyl(0.12, 0.12, 0.04, 14), '#ffc93c', { p: [-0.36 + i * 0.12, 0.75 + (i % 2) * 0.05, -0.05 + (i % 3) * 0.08], r: [Math.PI / 2 - 0.4, 0, (i - 3) * 0.2] }));
  }
  const g = build(p);
  MODELS[key] = g;
  return g;
}
