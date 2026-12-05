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
const HEAD_K = 1.36; // head enlargement (stylised proportions)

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
    this.shades = false;
    if (this.body) {
      this.root.remove(this.body);
      this.mats.forEach((m) => m.dispose());
      if (this.geo) this.geo.dispose();
    }
    if (this.ownGeo) this.ownGeo.forEach((x) => x.dispose());
    this.ownGeo = [];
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
      if (r === R_SKIN && B.cheek[i] > 0.01) tmp.lerp(blush, B.cheek[i] * 0.55);
      if (B.cheek[i] < 0) tmp.multiplyScalar(0.62);
      // subtle vertical shading: garments a touch darker toward the hem
      if (r === R_BOTTOM) tmp.multiplyScalar(0.92 + 0.08 * Math.min(1, (pos[i * 3 + 1] - 0.6) / 0.5));
      tmp.toArray(col, i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.geo = geo;
    const shiny = skin.shiny;
    const bodyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: shiny ? 0.3 : 0.58, metalness: shiny ? 0.25 : 0 });
    addRim(bodyMat, shiny ? 0.45 : 0.22, '#fff4ea', 0.07);
    this.mats.push(bodyMat);
    const { bones, list, skeleton } = makeSkeleton(B.JR);
    this.bones = bones;
    const clothMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: shiny ? 0.3 : 0.5, metalness: shiny ? 0.25 : 0, side: THREE.DoubleSide });
    addRim(clothMat, shiny ? 0.45 : 0.2, '#ffffff', 0.08);
    this.mats.push(clothMat);
    for (const gr of src.groups) geo.addGroup(gr.start, gr.count, gr.materialIndex);
    const mesh = new THREE.SkinnedMesh(geo, [bodyMat, clothMat]);
    mesh.castShadow = this.shadows;
    mesh.frustumCulled = false;
    mesh.add(bones.root);
    mesh.bind(skeleton);
    // stylised proportions: big head, chunky hands and feet (scale after bind = real enlargement)
    bones.head.scale.setScalar(HEAD_K);
    for (const k of ['L', 'R']) {
      bones['hand' + k].scale.setScalar(1.3);
      bones['foot' + k].scale.setScalar(1.2);
    }
    mesh.morphTargetInfluences = [0, 0, 0];
    this.mesh = mesh;

    const body = (this.body = new THREE.Group());
    body.add(mesh);
    this.root.add(body);
    this.J = B.J;
    this.rest = {};
    for (const k of Object.keys(bones)) this.rest[k] = bones[k].position.clone();

    // ---- face (children of the head bone): big cartoon eyes, brows and a mouth with expressions ----
    const head = bones.head;
    const HO = B.J.head;
    const at = (x, y, z) => [x - HO[0], y - HO[1], z - HO[2]];
    const HC = [0, 1.785, 0.012];
    const HR = [0.102, 0.128, 0.118];
    const Z = new THREE.Vector3(0, 0, 1);
    // point + normal on the (upper) head ellipsoid for a unit-sphere direction
    const surf = (ux, uy) => {
      const uz = Math.sqrt(Math.max(0, 1 - ux * ux - uy * uy));
      const p = at(HC[0] + ux * HR[0], HC[1] + uy * HR[1], HC[2] + uz * HR[2]);
      const n = new THREE.Vector3(ux / HR[0], uy / HR[1], uz / HR[2]).normalize();
      return { p, n };
    };
    const onSurf = (grp, sp) => {
      grp.position.set(sp.p[0], sp.p[1], sp.p[2]);
      grp.quaternion.setFromUnitVectors(Z, sp.n);
      head.add(grp);
      return grp;
    };
    const girl = skin.gender !== 'boy';
    const white = this.stdMat('#ffffff', { roughness: 0.22 });
    const iris = this.stdMat(skin.eyes || (girl ? '#3b7fd9' : '#5a3418'), { roughness: 0.2 });
    const pupil = this.stdMat('#120a14', { roughness: 0.15 });
    const ink = this.stdMat('#24141c', { roughness: 0.5 });
    const blonde = ['#ffef9a', '#f5d36b', '#ffd34d', '#ffd23f'].includes(skin.hair);
    const brow = this.stdMat(blonde ? '#b07a34' : skin.hair === '#ff8c3a' ? '#c4561c' : '#2b1a14', { roughness: 0.8 });
    const lip = this.stdMat(girl ? '#d9435c' : '#7a2a35', { roughness: 0.35 });
    const cavity = this.stdMat('#5b1526', { roughness: 0.7 });
    const tongue = this.stdMat('#ff7a8f', { roughness: 0.5 });
    const glint = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    this.mats.push(glint);
    const arc = (r, tube, a, rot = 0) => {
      const t = new THREE.TorusGeometry(r, tube, 6, 22, a);
      t.rotateZ(Math.PI / 2 - a / 2 + rot);
      this.ownGeo.push(t);
      return t;
    };
    this.ownGeo = this.ownGeo || [];
    const linerGeo = arc(0.0255, girl ? 0.0042 : 0.0032, Math.PI * 0.86);
    const happyGeo = arc(0.02, 0.0045, Math.PI * 0.9);
    const browGeo = arc(0.03, girl ? 0.0036 : 0.0048, Math.PI * 0.42);
    const smileGeo = arc(0.021, girl ? 0.0052 : 0.0042, Math.PI * 0.78, Math.PI);
    this.eyes = [];
    this.face = { eyes: [], brows: [] };
    for (const s of [1, -1]) {
      const E = onSurf(new THREE.Group(), surf(s * 0.41, 0.07));
      const open = new THREE.Group();
      E.add(open);
      this.part(g.sphere, white, open, { s: [0.0245, 0.029, 0.0068] });
      const look = new THREE.Group();
      open.add(look);
      this.part(g.sphere, iris, look, { p: [0, -0.0018, 0.0036], s: [0.0158, 0.0188, 0.0038] });
      const pup = this.part(g.sphereLo, pupil, look, { p: [0, -0.0018, 0.0058], s: [0.0084, 0.0102, 0.003] });
      const h1 = new THREE.Mesh(g.sphereLo, glint);
      h1.position.set(0.0058, 0.0068, 0.0088);
      h1.scale.setScalar(0.0044);
      look.add(h1);
      const h2 = new THREE.Mesh(g.sphereLo, glint);
      h2.position.set(-0.0048, -0.0082, 0.0078);
      h2.scale.setScalar(0.0021);
      look.add(h2);
      const liner = new THREE.Mesh(linerGeo, ink);
      liner.position.set(0, 0.0008, 0.0036);
      liner.scale.set(1, 1.12, 0.7);
      open.add(liner);
      if (girl) {
        for (const k of [0, 1]) {
          const fl = this.part(g.sphereLo, ink, open, { p: [s * (0.024 + k * 0.004), 0.0135 - k * 0.006, 0.003], s: [0.0085, 0.0026, 0.0026], r: [0, 0, s * (0.6 - k * 0.45)] });
          fl.userData.lash = true;
        }
      }
      const happy = new THREE.Mesh(happyGeo, ink);
      happy.position.set(0, -0.004, 0.003);
      happy.scale.set(1.1, 0.9, 0.7);
      happy.visible = false;
      E.add(happy);
      this.eyes.push(open);
      this.face.eyes.push({ E, open, look, pup, happy, s });
      const Bw = onSurf(new THREE.Group(), surf(s * 0.39, 0.44));
      const bm = new THREE.Mesh(browGeo, brow);
      bm.position.z = 0.002;
      bm.scale.set(1, 0.8, 0.6);
      Bw.add(bm);
      this.face.brows.push({ g: Bw, m: bm, s, y0: Bw.position.y });
    }
    // mouth sits on the lower face (where the jaw tapers); pushed forward as the cheeks fill out
    const M = new THREE.Group();
    M.position.set(...at(0, 1.7335, 0.1185));
    M.quaternion.setFromUnitVectors(Z, new THREE.Vector3(0, -0.28, 1).normalize());
    head.add(M);
    this.mouthG = M;
    this.mouthZ0 = M.position.z;
    const smile = new THREE.Mesh(smileGeo, girl ? lip : ink);
    smile.position.set(0, 0.006, 0.002);
    smile.scale.set(1, 0.75, 0.6);
    M.add(smile);
    const openM = new THREE.Group();
    M.add(openM);
    this.part(g.sphere, cavity, openM, { s: [0.0205, 0.0165, 0.0055] });
    this.part(g.sphere, tongue, openM, { p: [0, -0.0085, 0.0032], s: [0.0128, 0.0068, 0.0036] });
    this.part(g.sphere, white, openM, { p: [0, 0.0105, 0.0028], s: [0.0145, 0.0042, 0.003] });
    if (girl) this.part(g.torus, lip, openM, { s: [0.0205, 0.0165, 0.02], p: [0, 0, 0.0012] });
    const oh = this.part(g.sphere, cavity, M, { s: [0.0085, 0.0105, 0.0048] });
    openM.visible = false;
    oh.visible = false;
    this.face.smile = smile;
    this.face.open = openM;
    this.face.oh = oh;
    this.lips = smile;
    this.mouth = openM;
    this.expr = '';
    this.exprT = 0;
    this.chompT = 0;
    this.lookX = 0;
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
      this.shades = true;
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

  // kind: 'junk' (happy squint) | 'veg' | undefined
  eat(kind) {
    this.gulp = 1;
    this.mouthOpen = 0.22;
    this.chompT = 0.34;
    if (kind === 'junk') this.setExpr('yum', 0.55);
    else if (kind === 'veg') this.setExpr('crunch', 0.45);
  }

  // timed facial expression: smile | yum | crunch | joy | wow | shock | strain | sad
  setExpr(name, dur = 0.8) {
    this.expr = name;
    this.exprT = dur;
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
        if (this.onStep && m === 'run') this.onStep(f);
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
      const out = (this.skin.dress ? 0.3 : 0.2) + 0.62 * f;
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
      b.head.scale.setScalar(HEAD_K * (1 + gg * 0.08));
    } else b.head.scale.setScalar(HEAD_K);
    B.scale.set(squashX, squashY, squashX);
    // face
    this.mouthOpen = Math.max(0, this.mouthOpen - dt);
    this.chompT = Math.max(0, this.chompT - dt);
    this.exprT -= dt;
    let ex = this.exprT > 0 ? this.expr : '';
    if (!ex) {
      if (m === 'dance' || m === 'hover') ex = 'joy';
      else if (m === 'air') ex = 'wow';
      else if (m === 'stumble' || m === 'fall') ex = 'shock';
      else if (m === 'stuck' || m === 'sumo' || m === 'smash') ex = 'strain';
      else ex = 'smile';
    }
    this.nextBlink -= dt;
    if (this.nextBlink < 0) {
      this.blink = 0.12;
      this.nextBlink = 2 + Math.random() * 3;
    }
    let eyeOpen = { smile: 1, yum: 1, crunch: 0.7, joy: 1, wow: 1.12, shock: 1.15, strain: 0.5, sad: 0.75 }[ex] ?? 1;
    eyeOpen = Math.min(eyeOpen, eyesOpen < 1 ? Math.max(eyesOpen, 0.45) : 2);
    const happyEyes = ex === 'joy' || ex === 'yum';
    if (this.blink > 0) {
      this.blink -= dt;
      eyeOpen = 0.08;
    }
    const pupK = ex === 'shock' ? 0.7 : ex === 'wow' ? 0.85 : 1;
    this.lookX += (-this.steer * 0.006 - this.lookX) * Math.min(1, dt * 8);
    for (const e of this.face.eyes) {
      e.open.visible = !happyEyes && !this.shades;
      e.happy.visible = happyEyes && !this.shades;
      e.open.scale.set(eyeOpen > 1 ? eyeOpen : 1, eyeOpen, 1);
      e.look.position.x = this.lookX;
      e.pup.scale.set(0.0084 * pupK, 0.0102 * pupK, 0.003);
    }
    // brows: raise (y) and tilt (+ = angry, - = worried)
    const [bRaise, bTilt] = { smile: [0, 0], yum: [0.003, -0.1], crunch: [-0.001, 0.2], joy: [0.005, -0.12], wow: [0.007, -0.1], shock: [0.008, -0.38], strain: [-0.003, 0.42], sad: [0.002, -0.45] }[ex] || [0, 0];
    for (const br of this.face.brows) {
      br.m.position.y += (bRaise - br.m.position.y) * Math.min(1, dt * 14);
      br.m.rotation.z += (br.s * bTilt - br.m.rotation.z) * Math.min(1, dt * 14);
    }
    // mouth: smile / open (chomp, shout) / "o"
    let open = 0;
    let oh = false;
    if (this.chompT > 0) open = 0.25 + 0.75 * Math.abs(Math.sin(this.chompT * Math.PI * 3));
    else if (mouthO) open = 0.9;
    else if (ex === 'joy') open = 0.85;
    else if (ex === 'shock') open = 0.7;
    else if (ex === 'strain') open = 0.38;
    else if (ex === 'wow') oh = true;
    const F = this.face;
    F.open.visible = open > 0.05 && !oh;
    F.open.scale.set(1, Math.max(0.3, open), 1);
    F.oh.visible = oh;
    F.smile.visible = !F.open.visible && !oh;
    F.smile.rotation.z = ex === 'sad' ? Math.PI : 0;
    F.smile.position.y = ex === 'sad' ? -0.006 : 0.006;
    this.mouthG.position.z = this.mouthZ0 + 0.0135 * Math.max(0, Math.min(1.4, this.f));
    if (this.halo) this.halo.position.y = 0.62 + Math.sin(this.time * 3) * 0.03;
  }

  get width() {
    return 0.72 + 2.1 * Math.max(0, this.f) - 0.2 * this.t;
  }
}
