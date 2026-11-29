// ---------------------------------------------------------------------------
// Procedural, seamless, skinned human body.
// - Sculpted from signed-distance primitives and polygonised with marching cubes,
//   so the whole body is one smooth surface (no visible "ball and stick" parts).
// - 18-bone skeleton with distance-based skin weights.
// - Morph targets: 0 = fat (belly, hips, butt, thighs, arms, chin, cheeks),
//   1 = thin, 2 = belly jiggle. Per-vertex region ids drive outfit colours.
// Variants: 'dress' (girl in a dress), 'girl' (girl, top + shorts), 'boy'.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { ellipsoid, sphere, cone, buildField, polygonize } from './sculpt.js';

export const R_SKIN = 0;
export const R_TOP = 1;
export const R_BOTTOM = 2;
export const R_SHOE = 3;
export const R_HAIR = 4;

// ---- joints (A-pose, character faces +Z, feet at y = 0) --------------------------------
function joints(v) {
  const male = v === 'boy';
  const sw = male ? 0.205 : 0.185; // shoulder half width
  const J = {
    pelvis: [0, 1.02, 0],
    spine: [0, 1.2, 0],
    chest: [0, 1.4, 0],
    neck: [0, 1.585, -0.005],
    head: [0, 1.68, 0.0],
    headC: [0, 1.785, 0.012],
  };
  for (const s of [1, -1]) {
    const k = s > 0 ? 'L' : 'R';
    J['shoulder' + k] = [s * sw, 1.535, -0.01];
    J['elbow' + k] = [s * (sw + 0.185), 1.315, -0.02];
    J['wrist' + k] = [s * (sw + 0.345), 1.125, 0.0];
    J['hand' + k] = [s * (sw + 0.405), 1.05, 0.012];
    J['hip' + k] = [s * (male ? 0.09 : 0.095), 0.965, 0];
    J['knee' + k] = [s * 0.11, 0.54, 0.015];
    J['ankle' + k] = [s * 0.115, 0.095, -0.02];
    J['toe' + k] = [s * 0.12, 0.025, 0.12];
  }
  return J;
}

// ---- body primitives ---------------------------------------------------------------------
function bodyPrims(v, J) {
  const male = v === 'boy';
  const P = [];
  const add = (p, k, tag) => P.push({ p, k, tag });
  // head
  add(ellipsoid(J.headC, [0.102, 0.128, 0.118]), 0, 'head');
  add(ellipsoid([0, 1.722, 0.033], male ? [0.078, 0.065, 0.078] : [0.07, 0.06, 0.075]), 0.05, 'head');
  add(ellipsoid([0, 1.775, 0.123], [0.014, 0.027, 0.02]), 0.018, 'head');
  for (const s of [1, -1]) add(ellipsoid([s * 0.1, 1.777, 0.0], [0.014, 0.03, 0.022]), 0.014, 'head');
  add(cone([0, 1.56, -0.008], [0, 1.72, 0.0], male ? 0.055 : 0.046, male ? 0.05 : 0.043), 0.03, 'neck');
  // torso
  add(cone([-J.shoulderL[0] + 0.015, 1.522, -0.012], [J.shoulderL[0] - 0.015, 1.522, -0.012], male ? 0.064 : 0.052, male ? 0.064 : 0.052), 0.06, 'shoulder');
  add(ellipsoid(J.chest, male ? [0.158, 0.17, 0.104] : [0.134, 0.16, 0.094]), 0.06, 'torso');
  if (!male) for (const s of [1, -1]) add(ellipsoid([s * 0.064, 1.405, 0.058], [0.06, 0.056, 0.052]), 0.04, 'torso');
  add(ellipsoid([0, 1.215, 0], male ? [0.13, 0.12, 0.09] : [0.11, 0.12, 0.08]), 0.08, 'torso');
  add(ellipsoid([0, 1.03, -0.005], male ? [0.14, 0.11, 0.1] : [0.156, 0.118, 0.104]), 0.08, 'pelvis');
  for (const s of [1, -1]) add(ellipsoid([s * 0.066, 0.985, -0.055], male ? [0.07, 0.075, 0.068] : [0.083, 0.088, 0.078]), 0.05, 'pelvis');
  // limbs
  for (const s of [1, -1]) {
    const k = s > 0 ? 'L' : 'R';
    const ar = male ? 1.14 : 1;
    add(cone(J['shoulder' + k], J['elbow' + k], 0.046 * ar, 0.035 * ar), 0.04, 'uarm' + k);
    add(cone(J['elbow' + k], J['wrist' + k], 0.034 * ar, 0.025 * ar), 0.025, 'farm' + k);
    add(cone(J['wrist' + k], J['hand' + k], 0.03 * ar, 0.024 * ar, 0.62), 0.016, 'hand' + k);
    add(cone([J['wrist' + k][0] + s * 0.012, 1.11, 0.03], [J['hand' + k][0] - s * 0.005, 1.07, 0.045], 0.011, 0.01), 0.012, 'hand' + k); // thumb
    add(cone(J['hip' + k], J['knee' + k], male ? 0.09 : 0.088, male ? 0.058 : 0.054), 0.06, 'thigh' + k);
    add(cone(J['knee' + k], J['ankle' + k], male ? 0.055 : 0.051, male ? 0.035 : 0.031), 0.03, 'shin' + k);
    add(ellipsoid([s * 0.113, 0.385, -0.03], male ? [0.05, 0.105, 0.05] : [0.045, 0.1, 0.045]), 0.04, 'shin' + k);
    // shoes
    add(cone([J['ankle' + k][0], 0.085, -0.03], J['toe' + k], male ? 0.045 : 0.036, male ? 0.04 : 0.028, 0.85), 0.02, 'foot' + k);
    if (!male) add(cone([s * 0.115, 0.07, -0.05], [s * 0.115, 0.0, -0.058], 0.014, 0.011), 0.008, 'foot' + k); // heel
    // garments with volume
    if (v !== 'dress') {
      const hk = J['hip' + k];
      const kn = J['knee' + k];
      const t = male ? 0.5 : 0.38;
      add(cone([hk[0], 0.99, hk[2]], [hk[0] + (kn[0] - hk[0]) * t, hk[1] + (kn[1] - hk[1]) * t, hk[2]], male ? 0.104 : 0.098, male ? 0.084 : 0.075), 0.03, 'shorts' + k);
      const sh = J['shoulder' + k];
      const el = J['elbow' + k];
      add(cone(sh, [sh[0] + (el[0] - sh[0]) * 0.42, sh[1] + (el[1] - sh[1]) * 0.42, sh[2]], male ? 0.064 : 0.056, male ? 0.054 : 0.047), 0.025, 'sleeve' + k);
    }
  }
  if (v === 'dress') {
    const sk = cone([0, 1.13, -0.006], [0, 0.6, -0.014], 0.112, 0.226, 0.8);
    add({ d: (x, y, z) => Math.max(sk.d(x, y, z), 0.655 - y), box: sk.box }, 0.07, 'skirt');
  }
  return P;
}

// ---- skeleton -------------------------------------------------------------------------------
const BONES = ['root', 'hips', 'spine', 'chest', 'neck', 'head', 'upperArmL', 'forearmL', 'handL', 'upperArmR', 'forearmR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'];
const PARENT = { hips: 'root', spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck', upperArmL: 'chest', forearmL: 'upperArmL', handL: 'forearmL', upperArmR: 'chest', forearmR: 'upperArmR', handR: 'forearmR', thighL: 'hips', shinL: 'thighL', footL: 'shinL', thighR: 'hips', shinR: 'thighR', footR: 'shinR' };
function bonePos(J) {
  return {
    root: [0, 0, 0],
    hips: J.pelvis,
    spine: J.spine,
    chest: J.chest,
    neck: J.neck,
    head: J.head,
    upperArmL: J.shoulderL,
    forearmL: J.elbowL,
    handL: J.wristL,
    upperArmR: J.shoulderR,
    forearmR: J.elbowR,
    handR: J.wristR,
    thighL: J.hipL,
    shinL: J.kneeL,
    footL: J.ankleL,
    thighR: J.hipR,
    shinR: J.kneeR,
    footR: J.ankleR,
  };
}
function boneSegs(J) {
  // segments used for weight falloff
  const S = {
    hips: [[0, 0.93, 0], [0, 1.1, 0]],
    spine: [[0, 1.12, 0], [0, 1.3, 0]],
    chest: [[0, 1.3, 0], [0, 1.53, 0]],
    neck: [[0, 1.56, 0], [0, 1.67, 0]],
    head: [[0, 1.69, 0.01], [0, 1.9, 0.01]],
  };
  for (const k of ['L', 'R']) {
    S['upperArm' + k] = [J['shoulder' + k], J['elbow' + k]];
    S['forearm' + k] = [J['elbow' + k], J['wrist' + k]];
    S['hand' + k] = [J['wrist' + k], J['hand' + k]];
    S['thigh' + k] = [J['hip' + k], J['knee' + k]];
    S['shin' + k] = [J['knee' + k], J['ankle' + k]];
    S['foot' + k] = [J['ankle' + k], J['toe' + k]];
  }
  return S;
}
function segDist(p, a, b) {
  const abx = b[0] - a[0];
  const aby = b[1] - a[1];
  const abz = b[2] - a[2];
  const apx = p[0] - a[0];
  const apy = p[1] - a[1];
  const apz = p[2] - a[2];
  const t = Math.max(0, Math.min(1, (apx * abx + apy * aby + apz * abz) / (abx * abx + aby * aby + abz * abz)));
  const dx = apx - abx * t;
  const dy = apy - aby * t;
  const dz = apz - abz * t;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// which bones a body part may be weighted to
const ALLOWED = {
  head: ['head'],
  neck: ['neck', 'head', 'chest'],
  shoulder: ['chest', 'neck', 'upperArmL', 'upperArmR'],
  torso: ['chest', 'spine', 'hips'],
  pelvis: ['hips', 'spine', 'thighL', 'thighR'],
  skirt: ['hips'],
};
for (const k of ['L', 'R']) {
  ALLOWED['uarm' + k] = ['upperArm' + k, 'chest', 'forearm' + k];
  ALLOWED['sleeve' + k] = ['upperArm' + k, 'chest'];
  ALLOWED['farm' + k] = ['forearm' + k, 'upperArm' + k, 'hand' + k];
  ALLOWED['hand' + k] = ['hand' + k, 'forearm' + k];
  ALLOWED['thigh' + k] = ['thigh' + k, 'hips', 'shin' + k];
  ALLOWED['shorts' + k] = ['thigh' + k, 'hips'];
  ALLOWED['shin' + k] = ['shin' + k, 'thigh' + k, 'foot' + k];
  ALLOWED['foot' + k] = ['foot' + k, 'shin' + k];
}

// fat deposits: centre, radii, amount, optional bias direction
function deposits(v) {
  const male = v === 'boy';
  const D = [];
  const g = (c, r, a, bias = null, only = null) => D.push({ c, r, a, bias, only });
  g([0, 1.17, 0.08], [0.18, 0.25, 0.17], male ? 0.27 : 0.22, [0, -0.1, 0.6]);
  g([0, 1.36, 0.09], [0.17, 0.13, 0.12], male ? 0.08 : 0.11);
  g([0, 1.37, 0.0], [0.22, 0.21, 0.19], male ? 0.15 : 0.14);
  g([0, 1.22, -0.07], [0.2, 0.24, 0.13], 0.09);
  for (const s of [1, -1]) {
    g([s * 0.14, 1.19, 0], [0.12, 0.24, 0.14], 0.13);
    g([s * 0.13, 1.0, 0], [0.12, 0.19, 0.13], male ? 0.1 : 0.12);
    g([s * 0.075, 0.97, -0.08], [0.11, 0.16, 0.11], male ? 0.11 : 0.15);
    g([s * 0.115, 0.74, 0.0], [0.11, 0.23, 0.11], 0.15);
    g([s * 0.11, 0.36, -0.02], [0.07, 0.17, 0.07], 0.07);
    g([s * (male ? 0.3 : 0.28), 1.43, -0.015], [0.1, 0.14, 0.1], 0.07);
    g([s * (male ? 0.45 : 0.43), 1.22, -0.01], [0.09, 0.12, 0.09], 0.035);
    g([s * 0.065, 1.745, 0.085], [0.05, 0.04, 0.05], 0.022);
  }
  g([0, 1.65, 0.04], [0.08, 0.06, 0.08], 0.05);
  g([0, 0.8, 0], [0.3, 0.18, 0.3], 0.04, null, 'skirt');
  return D;
}

function gauss(p, d) {
  const x = (p[0] - d.c[0]) / d.r[0];
  const y = (p[1] - d.c[1]) / d.r[1];
  const z = (p[2] - d.c[2]) / d.r[2];
  return Math.exp(-(x * x + y * y + z * z));
}

// ---- build a body variant (cached) ------------------------------------------------------------------
const cache = new Map();
export function getBody(v) {
  if (cache.has(v)) return cache.get(v);
  const J = joints(v);
  const prims = bodyPrims(v, J);
  const F = buildField(prims, [-0.68, -0.02, -0.3, 0.68, 2.0, 0.3], 0.0105);
  const { positions, index } = polygonize(F);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(new THREE.BufferAttribute(index, 1));
  geo.computeVertexNormals();
  const n = positions.length / 3;
  const nrm = geo.attributes.normal.array;
  const region = new Uint8Array(n);
  const part = new Array(n);
  const skinIndex = new Uint16Array(n * 4);
  const skinWeight = new Float32Array(n * 4);
  const fat = new Float32Array(n * 3);
  const thin = new Float32Array(n * 3);
  const jig = new Float32Array(n * 3);
  const cheek = new Float32Array(n);
  // neighbour lists for smoothing
  const idxArr = index;
  const nbr = Array.from({ length: n }, () => []);
  for (let t = 0; t < idxArr.length; t += 3) {
    const a0 = idxArr[t];
    const a1 = idxArr[t + 1];
    const a2 = idxArr[t + 2];
    nbr[a0].push(a1, a2);
    nbr[a1].push(a0, a2);
    nbr[a2].push(a0, a1);
  }
  const smooth3 = (arr, iters, renorm) => {
    let cur = arr;
    for (let it = 0; it < iters; it++) {
      const nxt = new Float32Array(cur.length);
      for (let i = 0; i < n; i++) {
        const N = nbr[i];
        let x = cur[i * 3];
        let y = cur[i * 3 + 1];
        let z = cur[i * 3 + 2];
        for (let k = 0; k < N.length; k++) {
          x += cur[N[k] * 3];
          y += cur[N[k] * 3 + 1];
          z += cur[N[k] * 3 + 2];
        }
        const c = 1 / (N.length + 1);
        x *= c;
        y *= c;
        z *= c;
        if (renorm) {
          const l = Math.hypot(x, y, z) || 1;
          x /= l;
          y /= l;
          z /= l;
        }
        nxt[i * 3] = x;
        nxt[i * 3 + 1] = y;
        nxt[i * 3 + 2] = z;
      }
      cur = nxt;
    }
    return cur;
  };
  const snrm = smooth3(geo.attributes.normal.array, 16, true);
  const segs = boneSegs(J);
  const dep = deposits(v);
  const boneIdx = Object.fromEntries(BONES.map((b, i) => [b, i]));
  const p = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    p[0] = positions[i * 3];
    p[1] = positions[i * 3 + 1];
    p[2] = positions[i * 3 + 2];
    // owning primitive
    let best = 1e9;
    let tag = 'torso';
    for (const pr of prims) {
      const d = pr.p.d(p[0], p[1], p[2]);
      if (d < best) {
        best = d;
        tag = pr.tag;
      }
    }
    part[i] = tag;
    const base = tag.replace(/[LR]$/, '');
    const bodyish = base === 'torso' || base === 'pelvis' || base === 'skirt' || base === 'thigh' || base === 'shorts';
    // how much this vertex belongs to the skirt (smooth, so nothing tears)
    let sk = 0;
    if (v === 'dress' && bodyish) sk = Math.max(0, Math.min(1, (1.17 - p[1]) / 0.14)) * Math.max(0, Math.min(1, (p[1] - 0.63) / 0.035));
    // region / colour class
    let r = R_SKIN;
    if (base === 'foot' || p[1] < 0.11) r = R_SHOE;
    else if (v === 'dress') {
      const ax = Math.abs(p[0]);
      if (sk > 0.02 || (bodyish && p[1] > 0.655 && p[1] < 1.2)) r = R_BOTTOM;
      else if (base === 'torso' || base === 'skirt' || base === 'pelvis') r = p[1] < 1.465 || (ax > 0.052 && ax < 0.094 && p[1] < 1.575) ? R_TOP : R_SKIN;
      else if (base === 'shoulder') r = ax > 0.055 && ax < 0.092 ? R_TOP : R_SKIN;
    } else {
      // clean geometric hems: waistband, shorts hem, sleeve hem, neckline
      const hem = v === 'boy' ? 0.745 : 0.8;
      if (base === 'torso' || base === 'pelvis' || base === 'shorts' || base === 'thigh') {
        if (p[1] < 1.1) r = p[1] > hem ? R_BOTTOM : R_SKIN;
        else r = p[1] < 1.555 ? R_TOP : R_SKIN;
      } else if (base === 'shoulder') r = Math.abs(p[0]) > 0.07 || p[1] < 1.548 ? R_TOP : R_SKIN;
      else if (base === 'uarm' || base === 'sleeve') {
        const side = p[0] >= 0 ? 'L' : 'R';
        const a0 = J['shoulder' + side];
        const a1 = J['elbow' + side];
        const dx = a1[0] - a0[0];
        const dy = a1[1] - a0[1];
        const tt = ((p[0] - a0[0]) * dx + (p[1] - a0[1]) * dy) / (dx * dx + dy * dy);
        r = tt < 0.4 ? R_TOP : R_SKIN;
      }
    }
    region[i] = r;
    if (v === 'dress' && r === R_BOTTOM && nrm[i * 3 + 1] < -0.6) cheek[i] = -1; // marks hem underside (shaded darker)
    // skin weights: distance falloff over the bones this part may follow
    const allowed = ALLOWED[tag] || ['chest'];
    const wmap = new Map();
    let tot = 0;
    for (const b of allowed) {
      const sg = segs[b];
      const d = segDist(p, sg[0], sg[1]) + 0.004;
      const w = 1 / Math.pow(d, 5);
      wmap.set(b, w);
      tot += w;
    }
    for (const [b, w] of wmap) wmap.set(b, (w / tot) * (1 - sk));
    if (sk > 0) {
      const side = p[0] >= 0 ? 'thighL' : 'thighR';
      const tw = Math.min(0.32, Math.abs(p[0]) * 1.5) * Math.max(0, Math.min(1, (1.0 - p[1]) / 0.3));
      wmap.set('hips', (wmap.get('hips') || 0) + sk * (1 - tw));
      wmap.set(side, (wmap.get(side) || 0) + sk * tw);
    }
    const ws = [...wmap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
    let sum = 0;
    for (const w of ws) sum += w[1];
    for (let k = 0; k < 4; k++) {
      if (k < ws.length) {
        skinIndex[i * 4 + k] = boneIdx[ws[k][0]];
        skinWeight[i * 4 + k] = ws[k][1] / sum;
      }
    }
    // morphs (along a smoothed normal) - fat deposits are smooth fields, independent of part tags
    const nx = snrm[i * 3];
    const ny = snrm[i * 3 + 1];
    const nz = snrm[i * 3 + 2];
    let a = 0;
    let bx = 0;
    let by = 0;
    let bz = 0;
    for (const d of dep) {
      let w = gauss(p, d) * d.a;
      if (d.only === 'skirt') w *= sk;
      a += w;
      if (d.bias) {
        bx += d.bias[0] * w * 0.5;
        by += d.bias[1] * w * 0.5;
        bz += d.bias[2] * w * 0.5;
      }
      if (d === dep[0]) {
        jig[i * 3] = nx * 0.5 * w * 0.35;
        jig[i * 3 + 1] = (ny * 0.3 - 0.5) * w * 0.35;
        jig[i * 3 + 2] = (nz * 0.5 + 0.4) * w * 0.35;
      }
    }
    if (base === 'head') a *= 0.6;
    // fat grows outward, not up/down: damp the vertical part so creases (under the bust) never fold
    const hl = Math.hypot(nx, nz);
    const hk = hl > 0.05 ? 1 / Math.max(hl, 0.55) : 0;
    fat[i * 3] = nx * hk * a + bx;
    fat[i * 3 + 1] = ny * a * 0.18 + by;
    fat[i * 3 + 2] = nz * hk * a + bz;
    const limb = base === 'uarm' || base === 'farm' || base === 'hand' || base === 'shin' || base === 'foot';
    const ta = base === 'head' ? 0.004 : limb ? 0.007 : 0.02;
    thin[i * 3] = -nx * ta;
    thin[i * 3 + 1] = -ny * ta * 0.5;
    thin[i * 3 + 2] = -nz * ta;
    // blush on cheeks
    if (base === 'head') {
      for (const s of [1, -1]) {
        const dx = (p[0] - s * 0.058) / 0.03;
        const dy = (p[1] - 1.752) / 0.022;
        cheek[i] = Math.max(cheek[i], Math.exp(-(dx * dx + dy * dy)) * (nz > 0.2 ? 1 : 0));
      }
    }
  }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndex, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeight, 4));
  const fatS = smooth3(fat, 6, false);
  const jigS = smooth3(jig, 4, false);
  geo.morphAttributes.position = [new THREE.Float32BufferAttribute(fatS, 3), new THREE.Float32BufferAttribute(thin, 3), new THREE.Float32BufferAttribute(jigS, 3)];
  geo.morphTargetsRelative = true;
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 0.6;
  const body = { geo, region, cheek, J, n };
  cache.set(v, body);
  return body;
}

export function makeSkeleton(J) {
  const P = bonePos(J);
  const bones = {};
  for (const name of BONES) {
    const b = new THREE.Bone();
    b.name = name;
    bones[name] = b;
  }
  for (const name of BONES) {
    if (name === 'root') continue;
    const par = PARENT[name];
    const a = P[name];
    const pp = P[par];
    bones[name].position.set(a[0] - pp[0], a[1] - pp[1], a[2] - pp[2]);
    bones[par].add(bones[name]);
  }
  const list = BONES.map((n) => bones[n]);
  return { bones, list, skeleton: new THREE.Skeleton(list) };
}

// ---- hair -----------------------------------------------------------------------------------------------
const hairCache = new Map();
export function getHair(style) {
  if (hairCache.has(style)) return hairCache.get(style);
  const HC = [0, 1.785, 0.012];
  const P = [];
  const add = (p, k = 0.02, op = 'add') => P.push({ p, k, op });
  const plane = (y0, slope, k = 0.016) => ({ p: { d: (x, y, z) => (y0 + slope * z - y) * 0.85, box: [-1, -1, -1, 1, 1, 1] }, k, op: 'cut' });
  const cap = (grow = 0.011, y0 = 1.77, slope = 0.72) => {
    add(ellipsoid([HC[0], HC[1] + 0.01, HC[2] - 0.008], [0.102 + grow, 0.128 + grow, 0.118 + grow]), 0);
    P.push(plane(y0, slope));
  };
  if (style === 'afro') {
    add(ellipsoid([0, 1.84, -0.02], [0.17, 0.16, 0.16]), 0);
    P.push(plane(1.775, 0.55));
  } else if (style === 'short' || style === 'spiky' || style === 'topknot') {
    cap(0.009, 1.795, 0.55);
  } else if (style === 'bob') {
    cap(0.012, 1.765, 0.7);
  } else {
    cap(0.012, 1.77, 0.72);
  }
  const prims = P.slice();
  // extra volumes are unioned after the cap has been cut
  const extra = [];
  const ex = (p, k = 0.025) => extra.push({ p, k, op: 'add' });
  if (style === 'bun') {
    ex(sphere([0, 1.928, -0.05], 0.068), 0.03);
    ex(ellipsoid([0.035, 1.872, 0.088], [0.07, 0.028, 0.032]), 0.02); // side-swept fringe
  }
  if (style === 'ponytail') {
    ex(sphere([0, 1.85, -0.118], 0.032), 0.02);
    ex(cone([0, 1.85, -0.13], [0, 1.6, -0.17], 0.048, 0.016), 0.02);
    ex(ellipsoid([-0.03, 1.87, 0.09], [0.07, 0.028, 0.03]), 0.02);
  }
  if (style === 'long') {
    ex(cone([0, 1.82, -0.06], [0, 1.47, -0.085], 0.105, 0.08, 0.5), 0.05);
    for (const s of [1, -1]) ex(cone([s * 0.095, 1.8, 0.02], [s * 0.11, 1.55, 0.0], 0.03, 0.022), 0.03);
    ex(ellipsoid([0.0, 1.875, 0.09], [0.08, 0.025, 0.03]), 0.02);
  }
  if (style === 'braids') {
    for (const s of [1, -1]) for (let i = 0; i < 6; i++) ex(sphere([s * (0.08 + i * 0.005), 1.74 - i * 0.05, -0.085 + i * 0.006], 0.028 - i * 0.002), 0.012);
  }
  if (style === 'bob') {
    ex(ellipsoid([0, 1.765, -0.02], [0.128, 0.105, 0.122]), 0.02);
  }
  if (style === 'spiky') {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const c = [Math.cos(a) * 0.05, 1.9, -0.01 + Math.sin(a) * 0.05];
      ex(cone(c, [c[0] * 1.9, 1.965, c[2] * 1.9 - 0.02], 0.03, 0.006), 0.015);
    }
  }
  if (style === 'topknot') ex(sphere([0, 1.94, -0.02], 0.04), 0.02);
  if (style === 'short' || style === 'spiky') ex(ellipsoid([0.02, 1.88, 0.085], [0.07, 0.022, 0.03]), 0.015);
  const F = buildField(prims, [-0.2, 1.55, -0.24, 0.2, 2.05, 0.2], 0.0065);
  // union the extras into the cut cap field
  const all = buildField(extra.length ? extra : [{ p: sphere([0, -5, 0], 0.01) }], [-0.2, 1.4, -0.24, 0.2, 2.05, 0.2], 0.0065);
  // merge: both fields share x/z grid; F starts at y=1.55, all at y=1.4
  const off = Math.round((1.55 - 1.4) / 0.0065);
  for (let k = 0; k < all.nz; k++)
    for (let j = 0; j < all.ny; j++)
      for (let i = 0; i < all.nx; i++) {
        const jj = j - off;
        if (jj < 0 || jj >= F.ny) continue;
        const qa = i + j * all.nx + k * all.nx * all.ny;
        const qf = i + jj * F.nx + k * F.nx * F.ny;
        const a = F.f[qf];
        const b = all.f[qa];
        const kk = 0.02;
        const h = Math.max(kk - Math.abs(a - b), 0) / kk;
        all.f[qa] = Math.min(a, b) - h * h * kk * 0.25;
      }
  const { positions, index } = polygonize(all);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(new THREE.BufferAttribute(index, 1));
  geo.computeVertexNormals();
  hairCache.set(style, geo);
  return geo;
}
