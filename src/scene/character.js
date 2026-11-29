// ---------------------------------------------------------------------------
// Runner character: one seamless skinned body (see body.js) with morph-target
// weight (skinny "TWIG" -> "ABSOLUTE UNIT"), springy inflate, belly jiggle,
// sculpted hair, face, outfits and accessories. Model faces +Z.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { getBody, getHair, makeSkeleton, R_SKIN, R_TOP, R_BOTTOM, R_SHOE } from './body.js';
import { addRim } from './materials.js';
import { fatOf, thinOf } from '../config.js';

const ARM_REST = 0.7; // A-pose angle of the arms in the bind pose (radians)

let shared = null;
function sharedGeo() {
  if (shared) return shared;
  shared = {
    sphere: new THREE.SphereGeometry(1, 20, 14),
    sphereLo: new THREE.SphereGeometry(1, 10, 8),
    box: new THREE.BoxGeometry(1, 1, 1),
    cyl: new THREE.CylinderGeometry(1, 1, 1, 18),
    cone: new THREE.ConeGeometry(1, 1, 12),
    torus: new THREE.TorusGeometry(1, 0.12, 8, 28),
    ring: new THREE.TorusGeometry(1, 0.22, 10, 32),
    star: (() => {
      const s = new THREE.Shape();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
        const r = i % 2 ? 0.45 : 1;
        if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      return new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false });
    })(),
    hairCap: new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.42),
  };
  return shared;
}

function variantOf(skin) {
  if (skin.gender === 'boy') return 'boy';
  return skin.dress ? 'dress' : 'girl';
}

export class Character {
  constructor(skin, { shadows = true } = {}) {
    this.shadows = shadows;
    this.root = new THREE.Group();
    this.weight = 50;
    this.f = fatOf(50);
    this.fv = 0;
    this.t = thinOf(50);
    this.phase = 0;
    this.time = Math.random() * 10;
    this.mode = 'idle';
    this.modeTime = 0;
    this.gulp = 0;
    this.mouthOpen = 0;
    this.blink = 0;
    this.nextBlink = 2;
    this.jig = { x: 0, v: 0 };
    this.jig2 = { x: 0, v: 0 };
    this.steer = 0;
    this.speed01 = 1;
    this.push = 0;
    this.build(skin);
  }

  stdMat(color, opts = {}) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...opts });
    addRim(m, 0.16);
    this.mats.push(m);
    return m;
  }

  part(geo, mat, parent, { p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], shadow = false } = {}) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(p[0], p[1], p[2]);
    m.scale.set(s[0], s[1], s[2]);
    m.rotation.set(r[0], r[1], r[2]);
    m.castShadow = shadow && this.shadows;
    parent.add(m);
    return m;
  }

  dispose() {
    this.mats.forEach((m) => m.dispose());
    if (this.geo) this.geo.dispose();
    this.root.clear();
  }

  build(skin) {
    this.halo = null;
    if (this.body) {
      this.root.remove(this.body);
      this.mats.forEach((m) => m.dispose());
      if (this.geo) this.geo.dispose();
    }
    this.skin = skin;
    this.mats = [];
    const v = variantOf(skin);
    const B = getBody(v);
    const g = sharedGeo();
    // per-character geometry: shared buffers, own colours
    const geo = new THREE.BufferGeometry();
    const src = B.geo;
    for (const k of ['position', 'normal', 'skinIndex', 'skinWeight']) geo.setAttribute(k, src.attributes[k]);
    geo.setIndex(src.index);
    geo.morphAttributes = src.morphAttributes;
    geo.morphTargetsRelative = true;
    geo.boundingSphere = src.boundingSphere;
    const col = new Float32Array(B.n * 3);
    const cs = new THREE.Color(skin.skin);
    const ct = new THREE.Color(skin.acc.includes('mawashi') ? skin.skin : skin.top);
    const cb = new THREE.Color(skin.acc.includes('mawashi') ? skin.accColor || '#5b3ccf' : skin.bottom);
    const csh = new THREE.Color(skin.shoes);
    const blush = new THREE.Color('#ff7f8e');
    const dark = new THREE.Color('#2a1f2a');
    const stripes = skin.acc.includes('stripes');
    const pos = src.attributes.position.array;
    const tmp = new THREE.Color();
    for (let i = 0; i < B.n; i++) {
      const r = B.region[i];
      let c = r === R_TOP ? ct : r === R_BOTTOM ? cb : r === R_SHOE ? csh : cs;
      if (stripes && (r === R_TOP || r === R_BOTTOM) && Math.floor(pos[i * 3 + 1] / 0.085) % 2 === 0) c = dark;
      tmp.copy(c);
      if (r === R_SKIN && B.cheek[i] > 0.01) tmp.lerp(blush, B.cheek[i] * 0.45);
      if (B.cheek[i] < 0) tmp.multiplyScalar(0.62);
      // subtle vertical shading: garments a touch darker toward the hem
      if (r === R_BOTTOM) tmp.multiplyScalar(0.92 + 0.08 * Math.min(1, (pos[i * 3 + 1] - 0.6) / 0.5));
      tmp.toArray(col, i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.geo = geo;
    const shiny = skin.shiny;
    const bodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: shiny ? 0.3 : 0.58, metalness: shiny ? 0.25 : 0 });
    addRim(bodyMat, shiny ? 0.45 : 0.2);
    this.mats.push(bodyMat);
    const { bones, list, skeleton } = makeSkeleton(B.J);
    this.bones = bones;
    const clothMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: shiny ? 0.3 : 0.5, metalness: shiny ? 0.25 : 0, side: THREE.DoubleSide });
    addRim(clothMat, shiny ? 0.45 : 0.18);
    this.mats.push(clothMat);
    for (const gr of src.groups) geo.addGroup(gr.start, gr.count, gr.materialIndex);
    const mesh = new THREE.SkinnedMesh(geo, [bodyMat, clothMat]);
    mesh.castShadow = this.shadows;
    mesh.frustumCulled = false;
    mesh.add(bones.root);
    mesh.bind(skeleton);
    mesh.morphTargetInfluences = [0, 0, 0];
    this.mesh = mesh;

    const body = (this.body = new THREE.Group());
    body.add(mesh);
    this.root.add(body);
    this.J = B.J;
    this.rest = {};
    for (const k of Object.keys(bones)) this.rest[k] = bones[k].position.clone();

    // ---- face (children of the head bone) ----
    const head = bones.head;
    const HO = B.J.head;
    const at = (x, y, z) => [x - HO[0], y - HO[1], z - HO[2]];
    const white = this.stdMat('#ffffff', { roughness: 0.3 });
    const iris = this.stdMat(skin.eyes || '#4a2c1a', { roughness: 0.25 });
    const pupil = this.stdMat('#120a10', { roughness: 0.2 });
    const lash = this.stdMat('#1c1216', { roughness: 0.6 });
    const brow = this.stdMat(skin.hair === '#ffef9a' || skin.hair === '#f5d36b' || skin.hair === '#ffd34d' ? '#b7853a' : '#2b1a14', { roughness: 0.8 });
    const lip = this.stdMat(skin.gender === 'boy' ? '#c47a72' : '#e0566b', { roughness: 0.4 });
    const mouthIn = this.stdMat('#6b1f2e', { roughness: 0.6 });
    this.eyes = [];
    for (const s of [1, -1]) {
      const eg = new THREE.Group();
      eg.position.set(...at(s * 0.04, 1.788, 0.105));
      eg.rotation.set(0, s * 0.28, 0);
      head.add(eg);
      this.part(g.sphere, white, eg, { s: [0.025, 0.02, 0.013] });
      this.part(g.sphere, iris, eg, { p: [0, -0.001, 0.0085], s: [0.0128, 0.014, 0.0065] });
      this.part(g.sphereLo, pupil, eg, { p: [0, -0.001, 0.0138], s: [0.0065, 0.0072, 0.003] });
      const hl = new THREE.Mesh(g.sphereLo, new THREE.MeshBasicMaterial({ color: '#ffffff' }));
      this.mats.push(hl.material);
      hl.position.set(0.0045, 0.0045, 0.0155);
      hl.scale.setScalar(0.0034);
      eg.add(hl);
      // upper lid / lashes
      this.part(g.sphere, lash, eg, { p: [0, 0.0135, 0.004], s: [0.0265, 0.0042, 0.011], r: [0.25, 0, 0] });
      if (skin.gender !== 'boy') this.part(g.box, lash, eg, { p: [s * 0.025, 0.0125, 0.006], s: [0.009, 0.0028, 0.004], r: [0, 0, s * 0.55] });
      this.eyes.push(eg);
      this.part(g.sphere, brow, head, { p: at(s * 0.042, 1.832, 0.108), s: [0.025, 0.0045, 0.006], r: [0.1, s * 0.25, s * -0.1] });
    }
    this.lips = this.part(g.sphere, lip, head, { p: at(0, 1.733, 0.114), s: [0.023, 0.0085, 0.01] });
    this.mouth = this.part(g.sphere, mouthIn, head, { p: at(0, 1.732, 0.113), s: [0.016, 0.014, 0.008] });
    this.mouth.visible = false;
    // ---- hair ----
    const hairMat = this.stdMat(skin.hair, { roughness: 0.42 });
    this.hair = new THREE.Mesh(getHair(skin.hairStyle), hairMat);
    this.hair.position.set(-HO[0], -HO[1], -HO[2]);
    this.hair.castShadow = this.shadows;
    head.add(this.hair);
    // ---- accessories ----
    this.anchor = new THREE.Group(); // maps old accessory coordinates (head r~0.3) onto the new head
    this.anchor.position.set(...at(0, 1.785, 0.012));
    this.anchor.scale.set(0.41, 0.45, 0.41);
    head.add(this.anchor);
    this.buildAcc(skin);
    // dizzy stars
    this.stars = new THREE.Group();
    this.stars.position.set(0, 0.32, 0);
    head.add(this.stars);
    const gold = this.stdMat('#ffc93c', { emissive: new THREE.Color('#5a3a00'), roughness: 0.3 });
    for (let i = 0; i < 4; i++) {
      const st = new THREE.Mesh(g.star, gold);
      st.scale.setScalar(0.045);
      st.userData.a = (i / 4) * Math.PI * 2;
      this.stars.add(st);
    }
    this.stars.visible = false;
    mesh.scale.setScalar(1.06);
    this.applyShape();
  }

  buildAcc(skin) {
    const g = sharedGeo();
    const a = skin.acc;
    const A = this.anchor;
    const accMat = this.stdMat(skin.accColor || '#ffd23f');
    const hatMat = skin.hatColor ? this.stdMat(skin.hatColor) : accMat;
    const gold = this.stdMat('#ffc93c', { metalness: 0.4, roughness: 0.3 });
    if (a.includes('headband')) this.part(g.torus, hatMat, A, { p: [0, 0.14, -0.02], r: [Math.PI / 2 - 0.25, 0, 0], s: [0.33, 0.33, 0.55] });
    if (a.includes('chefhat')) {
      const w = this.stdMat('#ffffff');
      this.part(g.cyl, w, A, { p: [0, 0.36, -0.02], s: [0.22, 0.2, 0.22] });
      this.part(g.sphere, w, A, { p: [0, 0.56, -0.02], s: [0.3, 0.2, 0.3] });
    }
    if (a.includes('crown')) {
      const cr = new THREE.Group();
      cr.position.set(0, 0.36, -0.02);
      cr.rotation.x = -0.15;
      A.add(cr);
      this.part(g.cyl, gold, cr, { s: [0.17, 0.08, 0.17] });
      for (let i = 0; i < 5; i++) {
        const an = (i / 5) * Math.PI * 2;
        this.part(g.cone, gold, cr, { p: [Math.sin(an) * 0.15, 0.1, Math.cos(an) * 0.15], s: [0.045, 0.13, 0.045] });
        this.part(g.sphereLo, this.stdMat(i % 2 ? '#ff3366' : '#4fd0ff', { roughness: 0.2 }), cr, { p: [Math.sin(an) * 0.172, 0, Math.cos(an) * 0.172], s: [0.026, 0.026, 0.026] });
      }
    }
    if (a.includes('shades')) {
      const dk = this.stdMat('#141018', { roughness: 0.15, metalness: 0.3 });
      for (const s of [1, -1]) this.part(g.sphere, dk, A, { p: [s * 0.095, 0.01, 0.27], s: [0.075, 0.05, 0.025] });
      this.part(g.box, dk, A, { p: [0, 0.025, 0.285], s: [0.07, 0.014, 0.014] });
      this.eyes.forEach((e) => (e.visible = false));
    }
    if (a.includes('mask')) this.part(g.sphere, accMat, A, { p: [0, 0.03, 0.01], s: [0.3, 0.065, 0.3] });
    if (a.includes('vikinghelm')) {
      const steel = this.stdMat('#c9d3e8', { metalness: 0.5, roughness: 0.35 });
      this.part(g.hairCap, steel, A, { p: [0, 0.07, -0.02], s: [0.34, 0.32, 0.34], r: [-0.15, 0, 0] });
      for (const s of [1, -1]) this.part(g.cone, this.stdMat('#fff4dc'), A, { p: [0.3 * s, 0.26, -0.02], s: [0.06, 0.24, 0.06], r: [0, 0, -0.8 * s] });
    }
    if (a.includes('astrohelm')) {
      const glass = new THREE.MeshStandardMaterial({ color: '#bfe9ff', transparent: true, opacity: 0.28, roughness: 0.05, depthWrite: false });
      this.mats.push(glass);
      const hm = new THREE.Mesh(g.sphere, glass);
      hm.scale.setScalar(0.5);
      hm.position.y = 0.04;
      hm.renderOrder = 2;
      A.add(hm);
      this.part(g.ring, this.stdMat('#9aa6c8', { metalness: 0.4 }), A, { p: [0, -0.36, 0], r: [Math.PI / 2, 0, 0], s: [0.32, 0.32, 0.5] });
    }
    if (a.includes('antennae')) {
      const dk = this.stdMat('#1c1216');
      for (const s of [1, -1]) {
        this.part(g.cyl, dk, A, { p: [0.1 * s, 0.42, 0], s: [0.012, 0.22, 0.012], r: [0, 0, -0.3 * s] });
        this.part(g.sphere, dk, A, { p: [0.14 * s, 0.53, 0], s: [0.045, 0.045, 0.045] });
      }
    }
    if (a.includes('cap')) {
      this.part(g.hairCap, hatMat, A, { p: [0, 0.1, -0.01], s: [0.33, 0.32, 0.34], r: [-0.12, 0, 0] });
      this.part(g.cyl, hatMat, A, { p: [0, 0.16, 0.3], s: [0.2, 0.02, 0.16], r: [0.18, 0, 0] });
      this.part(g.sphereLo, this.stdMat('#ffffff'), A, { p: [0, 0.43, -0.04], s: [0.04, 0.03, 0.04] });
    }
    if (a.includes('partyhat')) {
      this.part(g.cone, hatMat, A, { p: [0.06, 0.55, -0.02], s: [0.16, 0.42, 0.16], r: [0, 0, -0.25] });
      this.part(g.sphere, this.stdMat('#ffd23f'), A, { p: [0.13, 0.76, -0.02], s: [0.06, 0.06, 0.06] });
      for (let i = 0; i < 3; i++) this.part(g.torus, this.stdMat(['#ff5fa2', '#3ddc97', '#ffffff'][i]), A, { p: [0.02 + i * 0.03, 0.4 + i * 0.12, -0.02], s: [0.13 - i * 0.035, 0.13 - i * 0.035, 0.4], r: [Math.PI / 2, 0.25, 0] });
    }
    if (a.includes('bunny')) {
      for (const s of [1, -1]) {
        this.part(g.sphere, hatMat, A, { p: [s * 0.12, 0.6, -0.04], s: [0.065, 0.24, 0.04], r: [0, 0, -s * 0.2] });
        this.part(g.sphere, this.stdMat('#ffb3c8'), A, { p: [s * 0.12, 0.6, -0.015], s: [0.035, 0.18, 0.02], r: [0, 0, -s * 0.2] });
      }
      this.part(g.torus, hatMat, A, { p: [0, 0.2, -0.02], r: [Math.PI / 2 - 0.3, 0, 0], s: [0.33, 0.33, 0.4] });
    }
    if (a.includes('flower')) {
      const fl = new THREE.Group();
      fl.position.set(0.25, 0.18, 0.12);
      fl.rotation.set(0.2, 0.9, 0.2);
      A.add(fl);
      for (let i = 0; i < 5; i++) {
        const an = (i / 5) * Math.PI * 2;
        this.part(g.sphere, hatMat, fl, { p: [Math.cos(an) * 0.07, Math.sin(an) * 0.07, 0], s: [0.065, 0.045, 0.02], r: [0, 0, an] });
      }
      this.part(g.sphere, this.stdMat('#ffd23f'), fl, { p: [0, 0, 0.015], s: [0.035, 0.035, 0.025] });
    }
    if (a.includes('halo')) {
      const hm = this.stdMat('#ffe680', { emissive: new THREE.Color('#ffcf3a'), emissiveIntensity: 0.9, roughness: 0.3 });
      this.halo = this.part(g.torus, hm, A, { p: [0, 0.62, -0.02], r: [Math.PI / 2, 0, 0], s: [0.22, 0.22, 0.5] });
    }
    const chest = this.bones.chest;
    const CO = this.J.chest;
    if (a.includes('bowtie')) for (const s of [1, -1]) this.part(g.cone, accMat, chest, { p: [s * 0.03, 1.555 - CO[1], 0.07], s: [0.025, 0.04, 0.02], r: [0, 0, (Math.PI / 2) * s] });
    this.cape = null;
    if (a.includes('cape')) {
      this.cape = new THREE.Group();
      this.cape.position.set(0, 1.53 - CO[1], -0.1);
      chest.add(this.cape);
      this.capeMesh = this.part(g.box, accMat, this.cape, { p: [0, -0.4, 0], s: [0.42, 0.8, 0.02], shadow: true });
    }
  }

  setSkin(skin) {
    this.build(skin);
  }

  setWeight(w, instant = false) {
    this.weight = w;
    if (instant) {
      this.f = fatOf(w);
      this.t = thinOf(w);
      this.fv = 0;
      this.applyShape();
    }
  }

  setMode(m) {
    if (this.mode === m) return;
    this.mode = m;
    this.modeTime = 0;
  }

  eat() {
    this.gulp = 1;
    this.mouthOpen = 0.22;
  }

  applyShape() {
    const f = Math.max(0, Math.min(1.4, this.f));
    const t = this.t;
    const mi = this.mesh.morphTargetInfluences;
    mi[0] = f;
    mi[1] = t;
    const R = this.rest;
    const b = this.bones;
    // limbs move apart as the body fills out
    b.upperArmL.position.x = R.upperArmL.x + 0.2 * f;
    b.upperArmR.position.x = R.upperArmR.x - 0.2 * f;
    b.upperArmL.position.z = b.upperArmR.position.z = R.upperArmL.z - 0.03 * f;
    b.upperArmL.position.y = b.upperArmR.position.y = R.upperArmL.y - 0.02 * f;
    b.thighL.position.x = R.thighL.x + 0.13 * f;
    b.thighR.position.x = R.thighR.x - 0.13 * f;
    b.neck.position.y = R.neck.y - 0.015 * f;
    if (this.cape) this.cape.position.z = -0.1 - 0.2 * f;
  }

  // arm helper: z = sideways angle from hanging straight down (+ = out), x = swing (- = forward)
  arm(side, x, z, elbow, twist = 0) {
    const s = side === 'L' ? 1 : -1;
    const u = this.bones['upperArm' + side];
    u.rotation.set(x, twist * s, s * (z - ARM_REST));
    this.bones['forearm' + side].rotation.set(elbow, 0, 0);
  }

  leg(side, hip, knee, spread = 0, foot = 0) {
    const s = side === 'L' ? 1 : -1;
    this.bones['thigh' + side].rotation.set(hip, 0, s * spread);
    this.bones['shin' + side].rotation.set(knee, 0, 0);
    this.bones['foot' + side].rotation.set(foot, 0, 0);
  }

  update(dt) {
    this.time += dt;
    this.modeTime += dt;
    const ft = fatOf(this.weight);
    this.fv += ((ft - this.f) * 110 - this.fv * 11) * dt;
    this.f += this.fv * dt;
    this.t += (thinOf(this.weight) - this.t) * Math.min(1, dt * 8);
    this.applyShape();
    const f = Math.max(0, this.f);
    const b = this.bones;
    const B = this.body;
    B.position.set(0, 0, 0);
    B.rotation.set(0, 0, 0);
    let squashX = 1;
    let squashY = 1;
    b.head.rotation.set(0, 0, 0);
    b.neck.rotation.set(0, 0, 0);
    b.spine.rotation.set(0, 0, 0);
    b.chest.rotation.set(0, 0, 0);
    b.hips.rotation.set(0, 0, 0);
    b.handL.rotation.set(0, 0, 0);
    b.handR.rotation.set(0, 0, 0);
    this.stars.visible = false;
    let eyesOpen = 1;
    let mouthO = this.mouthOpen > 0;
    const m = this.mode;
    if (m === 'run' || m === 'smash' || m === 'hover' || m === 'stuck') {
      const cad = m === 'stuck' ? 22 : (9.8 - 3.4 * f) * (0.6 + 0.5 * this.speed01) * (m === 'smash' ? 1.25 : 1);
      const prev = this.phase;
      this.phase += dt * cad;
      if (Math.floor(prev / Math.PI) !== Math.floor(this.phase / Math.PI)) {
        this.jig.v -= 2.4 * (0.2 + f);
        this.jig2.v -= 1.8 * (0.2 + f);
      }
      const s = Math.sin(this.phase);
      const c = Math.cos(this.phase);
      const amp = m === 'hover' ? 0 : 0.95 - 0.38 * f;
      const kneeA = 1.35 * (1 - 0.3 * f);
      if (m === 'hover') {
        this.leg('L', -0.22, 0.42, 0.08 + 0.05 * f);
        this.leg('R', -0.22, 0.42, 0.08 + 0.05 * f);
      } else {
        this.leg('L', -s * amp, 0.2 + Math.max(0, c) * kneeA, 0.02 + 0.05 * f, Math.max(0, -s) * 0.35);
        this.leg('R', s * amp, 0.2 + Math.max(0, -c) * kneeA, 0.02 + 0.05 * f, Math.max(0, s) * 0.35);
      }
      const out = 0.1 + 0.68 * f;
      if (m === 'smash') {
        this.arm('L', 0.55, out + 0.3, -0.7);
        this.arm('R', 0.55, out + 0.3, -0.7);
      } else if (m === 'hover') {
        this.arm('L', 0, 1.15 + Math.sin(this.time * 3) * 0.15, -0.25);
        this.arm('R', 0, 1.15 + Math.sin(this.time * 3 + 1) * 0.15, -0.25);
      } else if (m === 'stuck') {
        this.arm('L', -1.35 + s * 0.2, 0.6, -0.35);
        this.arm('R', -1.35 - s * 0.2, 0.6, -0.35);
        squashX = 0.88 + Math.sin(this.time * 30) * 0.03;
        b.head.rotation.z = Math.sin(this.time * 20) * 0.12;
        eyesOpen = 0.25;
        mouthO = true;
      } else {
        const armAmp = 0.85 - 0.35 * f;
        this.arm('L', s * armAmp, out, -1.0 + 0.4 * f);
        this.arm('R', -s * armAmp, out, -1.0 + 0.4 * f);
      }
      const bob = Math.abs(c) * (0.05 + 0.04 * f);
      B.position.y = m === 'hover' ? 0.38 + Math.sin(this.time * 4) * 0.04 : bob;
      B.rotation.z = (m === 'hover' ? 0 : s * (0.02 + 0.12 * f)) - this.steer * 0.12;
      B.rotation.x = m === 'smash' ? 0.34 : 0.06 + 0.06 * this.speed01;
      if (m !== 'hover') {
        b.hips.rotation.y = -s * 0.12;
        b.chest.rotation.y = s * 0.16;
        b.spine.rotation.x = 0.05;
      }
      if (this.cape) this.cape.rotation.x = -0.5 - Math.sin(this.time * 14) * 0.12;
    } else if (m === 'idle' || m === 'wave') {
      const br = Math.sin(this.time * 2.2);
      this.leg('L', 0, 0.03, 0.03 + 0.06 * f);
      this.leg('R', 0, 0.03, 0.03 + 0.06 * f);
      const out = 0.1 + 0.62 * f;
      this.arm('L', 0.05, out + br * 0.03, -0.2);
      const w = (this.time % 6) / 6;
      if (m === 'wave' || w < 0.28) {
        const k = m === 'wave' ? 1 : Math.sin((w / 0.28) * Math.PI);
        this.arm('R', -0.15 * k, out + 2.4 * k, -0.2 - 0.5 * k);
        b.forearmR.rotation.z = Math.sin(this.time * 12) * 0.45 * k;
        b.handR.rotation.z = -0.3 * k;
      } else this.arm('R', 0.05, out + br * 0.03, -0.2);
      squashY = 1 + br * 0.01;
      b.head.rotation.y = Math.sin(this.time * 0.7) * 0.25;
      b.head.rotation.z = Math.sin(this.time * 1.1) * 0.05;
      b.hips.rotation.z = Math.sin(this.time * 0.9) * 0.03;
      b.chest.rotation.z = -Math.sin(this.time * 0.9) * 0.03;
      if (this.cape) this.cape.rotation.x = -0.1 + br * 0.03;
    } else if (m === 'dance') {
      const tt = this.modeTime;
      const j = Math.abs(Math.sin(tt * 7));
      B.position.y = j * 0.3;
      squashY = 1 + (j - 0.5) * 0.08;
      this.leg('L', -0.35 * j, 0.7 * j, 0.12);
      this.leg('R', -0.35 * j, 0.7 * j, 0.12);
      this.arm('L', 0, 2.5 + Math.sin(tt * 14) * 0.3, -0.3);
      this.arm('R', 0, 2.5 + Math.sin(tt * 14 + 1) * 0.3, -0.3);
      B.rotation.z = Math.sin(tt * 7) * 0.12;
      b.hips.rotation.y = Math.sin(tt * 7) * 0.25;
      mouthO = true;
      eyesOpen = 0.4;
      if (this.cape) this.cape.rotation.x = -0.4;
    } else if (m === 'air') {
      this.leg('L', -0.75, 1.3, 0.12);
      this.leg('R', -0.5, 1.0, 0.12);
      this.arm('L', -0.3, 2.3 + Math.sin(this.time * 18) * 0.3, -0.4);
      this.arm('R', -0.3, 2.3 + Math.sin(this.time * 18) * 0.3, -0.4);
      mouthO = true;
      if (this.cape) this.cape.rotation.x = -1.1;
    } else if (m === 'stumble' || m === 'fall') {
      const tt = this.modeTime;
      B.rotation.x = m === 'fall' ? tt * 6 : -0.32 + Math.sin(tt * 10) * 0.08;
      if (m === 'fall') B.rotation.z = tt * 3;
      this.leg('L', -0.5 + Math.sin(tt * 18) * 0.5, 0.6, 0.2);
      this.leg('R', -0.5 - Math.sin(tt * 18) * 0.5, 0.6, 0.2);
      this.arm('L', -0.5, 2.0 + Math.sin(tt * 22) * 0.6, -0.4);
      this.arm('R', -0.5, 2.0 + Math.sin(tt * 22) * 0.6, -0.4);
      this.stars.visible = m === 'stumble';
      this.stars.rotation.y = tt * 6;
      this.stars.children.forEach((st) => {
        const a = st.userData.a;
        st.position.set(Math.cos(a) * 0.15, Math.sin(tt * 8 + a) * 0.02, Math.sin(a) * 0.15);
        st.rotation.y = tt * 4;
      });
      eyesOpen = 0.15;
      mouthO = true;
    } else if (m === 'sumo') {
      const p = this.push;
      this.leg('L', -0.55, 1.05, 0.5);
      this.leg('R', -0.55, 1.05, 0.5);
      B.position.y = -0.17;
      B.rotation.x = 0.35 + p * 0.15;
      const st = Math.sin(this.time * 30) * 0.08 * p;
      this.arm('L', -1.45 - p * 0.25 + st, 0.4, -0.2 + p * 0.2);
      this.arm('R', -1.45 - p * 0.25 - st, 0.4, -0.2 + p * 0.2);
      eyesOpen = 0.35;
      mouthO = p > 0.3;
      b.head.rotation.x = -0.3;
    }
    // jiggle springs
    const step = (j, k, c) => {
      j.v += (-k * j.x - c * j.v) * dt;
      j.x += j.v * dt;
    };
    step(this.jig, 240, 8);
    step(this.jig2, 190, 7);
    const jx = Math.max(-0.4, Math.min(0.4, this.jig.x));
    this.mesh.morphTargetInfluences[2] = jx * (0.35 + f) * 2.2;
    // gulp squash
    if (this.gulp > 0) {
      this.gulp = Math.max(0, this.gulp - dt * 5);
      const gg = Math.sin(this.gulp * Math.PI);
      squashX *= 1 + gg * 0.07;
      squashY *= 1 - gg * 0.05;
      b.head.scale.setScalar(1 + gg * 0.08);
    } else b.head.scale.setScalar(1);
    B.scale.set(squashX, squashY, squashX);
    // face
    this.mouthOpen = Math.max(0, this.mouthOpen - dt);
    this.mouth.visible = mouthO;
    this.lips.visible = !mouthO;
    this.nextBlink -= dt;
    if (this.nextBlink < 0) {
      this.blink = 0.12;
      this.nextBlink = 2 + Math.random() * 3;
    }
    if (this.blink > 0) {
      this.blink -= dt;
      eyesOpen = Math.min(eyesOpen, 0.08);
    }
    for (const e of this.eyes) e.scale.y = Math.max(0.08, eyesOpen);
    if (this.halo) this.halo.position.y = 0.62 + Math.sin(this.time * 3) * 0.03;
  }

  get width() {
    return 0.72 + 2.1 * Math.max(0, this.f) - 0.2 * this.t;
  }
}
