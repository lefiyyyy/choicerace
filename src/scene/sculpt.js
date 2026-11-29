// ---------------------------------------------------------------------------
// Tiny SDF sculpting kit + indexed marching cubes.
// Used to build smooth, seamless organic meshes (body, hair) at load time.
// ---------------------------------------------------------------------------
import { edgeTable, triTable } from 'three/examples/jsm/objects/MarchingCubes.js';

export function smin(a, b, k) {
  if (k <= 0) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}
export function smax(a, b, k) {
  return -smin(-a, -b, k);
}

// --- primitives: each returns {d(x,y,z), box:[x0,y0,z0,x1,y1,z1]} -------------------
export function ellipsoid(c, r) {
  const [cx, cy, cz] = c;
  const [rx, ry, rz] = r;
  return {
    d(x, y, z) {
      const px = (x - cx) / rx;
      const py = (y - cy) / ry;
      const pz = (z - cz) / rz;
      const k0 = Math.sqrt(px * px + py * py + pz * pz);
      const qx = px / rx;
      const qy = py / ry;
      const qz = pz / rz;
      const k1 = Math.sqrt(qx * qx + qy * qy + qz * qz);
      return k1 < 1e-9 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
    },
    box: [cx - rx, cy - ry, cz - rz, cx + rx, cy + ry, cz + rz],
  };
}
export function sphere(c, r) {
  const [cx, cy, cz] = c;
  return {
    d(x, y, z) {
      const dx = x - cx;
      const dy = y - cy;
      const dz = z - cz;
      return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
    },
    box: [cx - r, cy - r, cz - r, cx + r, cy + r, cz + r],
  };
}
// capsule between a (radius ra) and b (radius rb), radius interpolated linearly;
// zs < 1 squashes the depth (z) for flattened shapes
export function cone(a, b, ra, rb, zs = 1) {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const bx = b[0] - ax;
  const by = b[1] - ay;
  const bz = (b[2] - az) / zs;
  const L2 = Math.max(1e-9, bx * bx + by * by + bz * bz);
  const R = Math.max(ra, rb);
  return {
    d(x, y, z) {
      const px = x - ax;
      const py = y - ay;
      const pz = (z - az) / zs;
      const t = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / L2));
      const dx = px - bx * t;
      const dy = py - by * t;
      const dz = pz - bz * t;
      return (Math.sqrt(dx * dx + dy * dy + dz * dz) - (ra + (rb - ra) * t)) * Math.min(1, zs);
    },
    box: [Math.min(ax, b[0]) - R, Math.min(ay, b[1]) - R, Math.min(az, b[2]) - R, Math.max(ax, b[0]) + R, Math.max(ay, b[1]) + R, Math.max(az, b[2]) + R],
  };
}

// --- field rasterisation ----------------------------------------------------------------
// prims: [{p: primitive, k: blend radius, op: 'add'|'sub'|'cut'}]  'cut' = smooth intersect
export function buildField(prims, bounds, h) {
  const [x0, y0, z0, x1, y1, z1] = bounds;
  const nx = Math.ceil((x1 - x0) / h) + 1;
  const ny = Math.ceil((y1 - y0) / h) + 1;
  const nz = Math.ceil((z1 - z0) / h) + 1;
  const f = new Float32Array(nx * ny * nz).fill(1);
  const idx = (i, j, k) => i + j * nx + k * nx * ny;
  for (const pr of prims) {
    const op = pr.op || 'add';
    const k = pr.k || 0;
    const m = (op === 'add' ? k : 0) + h * 2;
    let bi0 = 0;
    let bj0 = 0;
    let bk0 = 0;
    let bi1 = nx - 1;
    let bj1 = ny - 1;
    let bk1 = nz - 1;
    if (op === 'add' || op === 'sub') {
      const b = pr.p.box;
      bi0 = Math.max(0, Math.floor((b[0] - m - x0) / h));
      bj0 = Math.max(0, Math.floor((b[1] - m - y0) / h));
      bk0 = Math.max(0, Math.floor((b[2] - m - z0) / h));
      bi1 = Math.min(nx - 1, Math.ceil((b[3] + m - x0) / h));
      bj1 = Math.min(ny - 1, Math.ceil((b[4] + m - y0) / h));
      bk1 = Math.min(nz - 1, Math.ceil((b[5] + m - z0) / h));
    }
    for (let kk = bk0; kk <= bk1; kk++) {
      const z = z0 + kk * h;
      for (let j = bj0; j <= bj1; j++) {
        const y = y0 + j * h;
        for (let i = bi0; i <= bi1; i++) {
          const x = x0 + i * h;
          const q = idx(i, j, kk);
          const d = pr.p.d(x, y, z);
          if (op === 'add') f[q] = smin(f[q], d, k);
          else if (op === 'sub') f[q] = smax(f[q], -d, k);
          else f[q] = smax(f[q], d, k);
        }
      }
    }
  }
  return { f, nx, ny, nz, x0, y0, z0, h };
}

// --- indexed marching cubes (shares vertices along grid edges) ------------------------------
const EDGE = [
  [0, 0, 0, 0], [1, 0, 0, 1], [0, 1, 0, 0], [0, 0, 0, 1],
  [0, 0, 1, 0], [1, 0, 1, 1], [0, 1, 1, 0], [0, 0, 1, 1],
  [0, 0, 0, 2], [1, 0, 0, 2], [1, 1, 0, 2], [0, 1, 0, 2],
];
export function polygonize(F) {
  const { f, nx, ny, nz, x0, y0, z0, h } = F;
  const nxy = nx * ny;
  const vmap = new Int32Array(nx * ny * nz * 3).fill(-1);
  const pos = [];
  const index = [];
  const vert = (i, j, k, axis) => {
    const key = (i + j * nx + k * nxy) * 3 + axis;
    let v = vmap[key];
    if (v >= 0) return v;
    const a = f[i + j * nx + k * nxy];
    const i2 = i + (axis === 0 ? 1 : 0);
    const j2 = j + (axis === 1 ? 1 : 0);
    const k2 = k + (axis === 2 ? 1 : 0);
    const b = f[i2 + j2 * nx + k2 * nxy];
    const t = Math.abs(b - a) < 1e-9 ? 0.5 : a / (a - b);
    v = pos.length / 3;
    pos.push(x0 + (i + (axis === 0 ? t : 0)) * h, y0 + (j + (axis === 1 ? t : 0)) * h, z0 + (k + (axis === 2 ? t : 0)) * h);
    vmap[key] = v;
    return v;
  };
  const corner = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  const ev = new Array(12);
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let ci = 0;
        for (let c = 0; c < 8; c++) {
          const cc = corner[c];
          if (f[i + cc[0] + (j + cc[1]) * nx + (k + cc[2]) * nxy] < 0) ci |= 1 << c;
        }
        const bits = edgeTable[ci];
        if (!bits) continue;
        for (let e = 0; e < 12; e++) if (bits & (1 << e)) ev[e] = vert(i + EDGE[e][0], j + EDGE[e][1], k + EDGE[e][2], EDGE[e][3]);
        const o = ci << 4;
        for (let t = 0; triTable[o + t] !== -1; t += 3) index.push(ev[triTable[o + t]], ev[triTable[o + t + 2]], ev[triTable[o + t + 1]]);
      }
  return { positions: new Float32Array(pos), index: pos.length / 3 > 65535 ? new Uint32Array(index) : new Uint16Array(index) };
}
