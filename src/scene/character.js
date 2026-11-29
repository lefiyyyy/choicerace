// ---------------------------------------------------------------------------
// Procedural toon runner. Body shape morphs continuously with weight (skinny
// twig -> absolute unit) with spring "inflate" overshoot and belly jiggle.
// The model faces +Z; rotate root by PI to run toward -Z.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { toonUnique, outlineMaterial } from './materials.js';
import { fatOf, thinOf } from '../config.js';

let G = null;
function geos() {
  if (G) return G;
  const cap = (r, l, seg = 14) => {
    const g = new THREE.CapsuleGeometry(r, l, 6, seg);
    g.translate(0, -l / 2, 0);
    return g;
  };
  G = {
    sphere: new THREE.SphereGeometry(1, 22, 14),
    sphereLo: new THREE.SphereGeometry(1, 12, 8),
    thigh: cap(0.1, 0.3),
    shin: cap(0.085, 0.3),
    upperArm: cap(0.068, 0.2),
    foreArm: cap(0.058, 0.18),
    neck: new THREE.CylinderGeometry(0.075, 0.085, 0.16, 12),
    dress: new THREE.CylinderGeometry(0.22, 0.36, 0.46, 24),
    smile: new THREE.TorusGeometry(0.055, 0.014, 6, 14, Math.PI),
    cone: new THREE.ConeGeometry(1, 1, 10),
    torus: new THREE.TorusGeometry(1, 0.12, 8, 28),
    ring: new THREE.TorusGeometry(1, 0.2, 8, 28),
    box: new THREE.BoxGeometry(1, 1, 1),
    cyl: new THREE.CylinderGeometry(1, 1, 1, 18),
    hairCap: new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.4),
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
  };
  return G;
}

const OUTLINE = outlineMaterial('#2a1740', 0.018);
const OUTLINE_THIN = outlineMaterial('#2a1740', 0.01);

export class Character {
  constructor(skin, { outline = true, shadows = true } = {}) {
    this.outline = outline;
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
    this.wave = 0;
    this.squint = 0;
    this.build(skin);
  }

  mat(color, opts) {
    const m = toonUnique(color, opts);
    this.mats.push(m);
    return m;
  }

  mesh(geo, mat, parent, { p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], outline = true, thin = false } = {}) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(p[0], p[1], p[2]);
    m.scale.set(s[0], s[1], s[2]);
    m.rotation.set(r[0], r[1], r[2]);
    m.castShadow = this.shadows;
    parent.add(m);
    if (outline && this.outline) {
      const o = new THREE.Mesh(geo, thin ? OUTLINE_THIN : OUTLINE);
      o.castShadow = false;
      m.add(o);
    }
    return m;
  }

  dispose() {
    this.mats.forEach((m) => m.dispose());
    this.root.clear();
  }

  build(skin) {
    if (this.body) {
      this.root.remove(this.body);
      this.mats.forEach((m) => m.dispose());
    }
    this.skin = skin;
    this.mats = [];
    const g = geos();
    const shiny = skin.shiny ? { emissive: new THREE.Color('#5a3a00'), rimStrength: 0.6 } : {};
    const M = {
      skin: this.mat(skin.skin),
      hair: this.mat(skin.hair),
      top: this.mat(skin.top, shiny),
      bottom: this.mat(skin.bottom, shiny),
      shoes: this.mat(skin.shoes),
      acc: this.mat(skin.accColor || '#ffd23f'),
      dark: this.mat('#2a1740', { rimStrength: 0 }),
      white: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
      cheek: this.mat('#ff8fa3'),
      mouth: this.mat('#b8264a'),
      gold: this.mat('#ffc93c', { emissive: new THREE.Color('#3a2400') }),
    };
    this.M = M;
    const body = (this.body = new THREE.Group());
    this.root.add(body);

    // --- legs ---
    const leg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(0.12 * side, 0.86, 0);
      body.add(hip);
      const thighMat = skin.dress ? M.skin : M.bottom;
      const thigh = this.mesh(g.thigh, thighMat, hip);
      const knee = new THREE.Group();
      knee.position.y = -0.36;
      hip.add(knee);
      const shin = this.mesh(g.shin, M.skin, knee);
      const shoe = this.mesh(g.sphere, M.shoes, knee, { p: [0, -0.4, 0.05], s: [0.11, 0.085, 0.17] });
      return { hip, knee, thigh, shin, shoe };
    };
    this.legL = leg(1);
    this.legR = leg(-1);

    // --- pelvis / glutes / torso / belly ---
    this.pelvis = this.mesh(g.sphere, skin.dress ? M.top : M.bottom, body, { p: [0, 0.92, 0], s: [0.24, 0.19, 0.19] });
    this.gluteL = this.mesh(g.sphere, skin.dress ? M.top : M.bottom, body, { p: [0.09, 0.88, -0.07], s: [0.12, 0.12, 0.11] });
    this.gluteR = this.mesh(g.sphere, skin.dress ? M.top : M.bottom, body, { p: [-0.09, 0.88, -0.07], s: [0.12, 0.12, 0.11] });
    this.torso = this.mesh(g.sphere, M.top, body, { p: [0, 1.24, 0], s: [0.23, 0.3, 0.16] });
    this.belly = this.mesh(g.sphere, skin.acc.includes('mawashi') ? M.skin : M.top, body, { p: [0, 1.12, 0.06], s: [0.15, 0.15, 0.12] });
    this.dress = null;
    if (skin.dress) this.dress = this.mesh(g.dress, M.top, body, { p: [0, 0.8, 0] });
    if (skin.acc.includes('mawashi')) {
      this.mesh(g.ring, M.acc, this.pelvis, { r: [Math.PI / 2, 0, 0], s: [1.0, 1.0, 1.4], p: [0, -0.1, 0] });
      // sumo: bare torso => torso uses skin
      this.torso.material = M.skin;
    }
    if (skin.acc.includes('stripes')) {
      this.mesh(g.torus, M.dark, this.torso, { r: [Math.PI / 2, 0, 0], p: [0, 0.25, 0], s: [0.97, 0.97, 1.4], outline: false });
      this.mesh(g.torus, M.dark, this.torso, { r: [Math.PI / 2, 0, 0], p: [0, -0.3, 0], s: [0.96, 0.96, 1.4], outline: false });
      this.mesh(g.torus, M.dark, this.belly, { r: [Math.PI / 2, 0, 0], p: [0, 0.0, 0], s: [1.0, 1.0, 1.2], outline: false });
    }

    // --- arms ---
    const arm = (side) => {
      const sh = new THREE.Group();
      sh.position.set(0.25 * side, 1.48, 0);
      body.add(sh);
      const ball = this.mesh(g.sphere, M.top, sh, { s: [0.085, 0.085, 0.085] });
      const upper = this.mesh(g.upperArm, M.skin, sh);
      const elbow = new THREE.Group();
      elbow.position.y = -0.28;
      sh.add(elbow);
      const fore = this.mesh(g.foreArm, M.skin, elbow);
      const hand = this.mesh(g.sphere, M.skin, elbow, { p: [0, -0.3, 0], s: [0.072, 0.072, 0.072] });
      return { sh, elbow, upper, fore, hand, ball, side };
    };
    this.armL = arm(1);
    this.armR = arm(-1);

    // --- neck & head ---
    this.neck = this.mesh(g.neck, M.skin, body, { p: [0, 1.56, 0] });
    const head = (this.head = new THREE.Group());
    head.position.set(0, 1.84, 0);
    body.add(head);
    this.skull = this.mesh(g.sphere, M.skin, head, { s: [0.3, 0.29, 0.29] });
    // face
    const eye = (x) => {
      const e = this.mesh(g.sphere, M.dark, head, { p: [x, 0.03, 0.255], s: [0.042, 0.055, 0.03], outline: false });
      const hl = new THREE.Mesh(g.sphereLo, M.white);
      hl.position.set(0.3, 0.35, 0.8);
      hl.scale.setScalar(0.35);
      e.add(hl);
      return e;
    };
    this.eyeL = eye(0.1);
    this.eyeR = eye(-0.1);
    this.browL = this.mesh(g.box, M.dark, head, { p: [0.1, 0.12, 0.262], s: [0.07, 0.016, 0.02], r: [0, 0, -0.12], outline: false });
    this.browR = this.mesh(g.box, M.dark, head, { p: [-0.1, 0.12, 0.262], s: [0.07, 0.016, 0.02], r: [0, 0, 0.12], outline: false });
    this.cheekL = this.mesh(g.sphereLo, M.cheek, head, { p: [0.165, -0.045, 0.22], s: [0.055, 0.035, 0.03], outline: false });
    this.cheekR = this.mesh(g.sphereLo, M.cheek, head, { p: [-0.165, -0.045, 0.22], s: [0.055, 0.035, 0.03], outline: false });
    this.nose = this.mesh(g.sphereLo, M.skin, head, { p: [0, -0.01, 0.29], s: [0.03, 0.025, 0.025], outline: false });
    this.smile = this.mesh(g.smile, M.dark, head, { p: [0, -0.075, 0.27], r: [0.3, 0, Math.PI], outline: false });
    this.mouth = this.mesh(g.sphereLo, M.mouth, head, { p: [0, -0.085, 0.265], s: [0.06, 0.05, 0.03], outline: false });
    this.mouth.visible = false;
    this.buildHair(skin, head, M);
    this.buildAcc(skin, head, M);

    // dizzy stars
    this.stars = new THREE.Group();
    this.stars.position.y = 0.42;
    head.add(this.stars);
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(g.star, M.gold);
      s.scale.setScalar(0.07);
      s.userData.a = (i / 4) * Math.PI * 2;
      this.stars.add(s);
    }
    this.stars.visible = false;
    this.applyShape(true);
  }

  buildHair(skin, head, M) {
    const g = geos();
    const st = skin.hairStyle;
    const capScale = st === 'afro' ? null : [0.315, 0.31, 0.32];
    this.pony = null;
    if (capScale) this.mesh(g.hairCap, M.hair, head, { p: [0, 0.035, -0.045], s: capScale, r: [-0.5, 0, 0] });
    // back of head cover
    if (st !== 'afro') this.mesh(g.sphere, M.hair, head, { p: [0, 0.0, -0.07], s: [0.31, 0.29, 0.26], outline: false });
    // fringe
    if (st !== 'afro' && st !== 'topknot') {
      for (let i = -1.5; i <= 1.5; i++) this.mesh(g.sphereLo, M.hair, head, { p: [i * 0.085, 0.215 - Math.abs(i) * 0.025, 0.19 - Math.abs(i) * 0.03], s: [0.085, 0.065, 0.07], r: [0, 0, -i * 0.3], outline: false });
    }
    if (st === 'bun') this.mesh(g.sphere, M.hair, head, { p: [0, 0.3, -0.1], s: [0.13, 0.12, 0.13] });
    if (st === 'ponytail') {
      this.mesh(g.sphere, M.acc, head, { p: [0, 0.14, -0.29], s: [0.05, 0.05, 0.05] });
      this.pony = new THREE.Group();
      this.pony.position.set(0, 0.14, -0.3);
      head.add(this.pony);
      this.mesh(g.sphere, M.hair, this.pony, { p: [0, -0.16, -0.06], s: [0.09, 0.2, 0.09] });
    }
    if (st === 'braids') {
      [-1, 1].forEach((s) => {
        for (let i = 0; i < 4; i++) this.mesh(g.sphere, M.hair, head, { p: [0.22 * s, -0.12 - i * 0.1, -0.12], s: [0.06, 0.065, 0.06] });
        this.mesh(g.sphereLo, M.acc, head, { p: [0.22 * s, -0.5, -0.12], s: [0.04, 0.03, 0.04], outline: false });
      });
    }
    if (st === 'long') this.mesh(g.sphere, M.hair, head, { p: [0, -0.2, -0.13], s: [0.32, 0.42, 0.18] });
    if (st === 'bob') this.mesh(g.sphere, M.hair, head, { p: [0, -0.01, -0.05], s: [0.34, 0.27, 0.31] });
    if (st === 'spiky') {
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 1.4 - Math.PI * 0.7;
        this.mesh(g.cone, M.hair, head, { p: [Math.sin(a) * 0.18, 0.27, -0.04 + Math.cos(a) * 0.08 - 0.06], s: [0.07, 0.2, 0.07], r: [-0.5, 0, -Math.sin(a) * 0.7] });
      }
    }
    if (st === 'afro') {
      this.mesh(g.sphere, M.hair, head, { p: [0, 0.14, -0.1], s: [0.43, 0.4, 0.36] });
    }
    if (st === 'topknot') {
      this.mesh(g.sphere, M.hair, head, { p: [0, 0.33, -0.04], s: [0.07, 0.11, 0.07], r: [0.4, 0, 0] });
    }
  }

  buildAcc(skin, head, M) {
    const g = geos();
    const a = skin.acc;
    if (a.includes('headband')) this.mesh(g.torus, M.acc, head, { p: [0, 0.13, -0.02], r: [Math.PI / 2 - 0.25, 0, 0], s: [0.31, 0.31, 0.6] });
    if (a.includes('chefhat')) {
      const w = this.mat('#ffffff');
      this.mesh(g.cyl, w, head, { p: [0, 0.34, -0.02], s: [0.2, 0.18, 0.2] });
      this.mesh(g.sphere, w, head, { p: [0, 0.52, -0.02], s: [0.27, 0.18, 0.27] });
    }
    if (a.includes('crown')) {
      const cr = new THREE.Group();
      cr.position.set(0, 0.29, -0.02);
      cr.rotation.x = -0.15;
      head.add(cr);
      this.mesh(g.cyl, M.gold, cr, { s: [0.16, 0.08, 0.16] });
      for (let i = 0; i < 5; i++) {
        const an = (i / 5) * Math.PI * 2;
        this.mesh(g.cone, M.gold, cr, { p: [Math.sin(an) * 0.14, 0.1, Math.cos(an) * 0.14], s: [0.04, 0.12, 0.04], outline: false });
        this.mesh(g.sphereLo, i % 2 ? M.mouth : this.mat('#4fd0ff'), cr, { p: [Math.sin(an) * 0.165, 0, Math.cos(an) * 0.165], s: [0.025, 0.025, 0.025], outline: false });
      }
    }
    if (a.includes('shades')) {
      this.mesh(g.sphere, M.dark, head, { p: [0.1, 0.035, 0.27], s: [0.075, 0.055, 0.03] });
      this.mesh(g.sphere, M.dark, head, { p: [-0.1, 0.035, 0.27], s: [0.075, 0.055, 0.03] });
      this.mesh(g.box, M.dark, head, { p: [0, 0.05, 0.285], s: [0.08, 0.015, 0.015], outline: false });
      this.eyeL.visible = this.eyeR.visible = false;
    }
    if (a.includes('mask')) this.mesh(g.sphere, M.acc, head, { p: [0, 0.04, 0.005], s: [0.31, 0.07, 0.295], outline: false });
    if (a.includes('vikinghelm')) {
      const steel = this.mat('#c9d3e8');
      this.mesh(g.hairCap, steel, head, { p: [0, 0.06, -0.02], s: [0.33, 0.3, 0.33], r: [-0.15, 0, 0] });
      [-1, 1].forEach((s) => this.mesh(g.cone, this.mat('#fff4dc'), head, { p: [0.3 * s, 0.24, -0.02], s: [0.06, 0.24, 0.06], r: [0, 0, -0.8 * s] }));
    }
    if (a.includes('astrohelm')) {
      const glass = new THREE.MeshToonMaterial({ color: '#bfe9ff', transparent: true, opacity: 0.35, gradientMap: this.M.skin.gradientMap, depthWrite: false });
      this.mats.push(glass);
      const hm = new THREE.Mesh(g.sphere, glass);
      hm.scale.setScalar(0.42);
      hm.position.y = 0.02;
      hm.renderOrder = 2;
      head.add(hm);
      this.mesh(g.ring, this.mat('#9aa6c8'), head, { p: [0, -0.3, 0], r: [Math.PI / 2, 0, 0], s: [0.3, 0.3, 0.5] });
    }
    if (a.includes('antennae')) {
      [-1, 1].forEach((s) => {
        this.mesh(g.cyl, M.dark, head, { p: [0.1 * s, 0.38, 0], s: [0.012, 0.22, 0.012], r: [0, 0, -0.3 * s], outline: false });
        this.mesh(g.sphere, M.dark, head, { p: [0.14 * s, 0.49, 0], s: [0.045, 0.045, 0.045] });
      });
    }
    if (a.includes('bowtie')) {
      [-1, 1].forEach((s) => this.mesh(g.cone, M.acc, this.body, { p: [0.05 * s, 1.52, 0.1], s: [0.05, 0.08, 0.04], r: [0, 0, (Math.PI / 2) * s] }));
    }
    this.cape = null;
    if (a.includes('cape')) {
      this.cape = new THREE.Group();
      this.cape.position.set(0, 1.5, -0.14);
      this.body.add(this.cape);
      this.capeMesh = this.mesh(g.box, M.acc, this.cape, { p: [0, -0.42, 0], s: [0.5, 0.85, 0.025] });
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
    const f = Math.max(0, this.f);
    const t = this.t;
    const k = 1 - 0.3 * t;
    const L = this.legL;
    const R = this.legR;
    this.pelvis.scale.set(0.24 * (1 + 1.7 * f) * k, 0.19 * (1 + 0.45 * f), 0.19 * (1 + 1.6 * f) * k);
    this.pelvis.position.y = 0.92 - 0.02 * f;
    const gs = [0.12 * (1 + 1.7 * f) * k, 0.12 * (1 + 1.2 * f), 0.11 * (1 + 1.7 * f) * k];
    this.gluteL.scale.set(gs[0], gs[1], gs[2]);
    this.gluteR.scale.set(gs[0], gs[1], gs[2]);
    this.gluteL.position.set(0.09 + 0.12 * f, 0.88 - 0.02 * f, -0.07 - 0.14 * f);
    this.gluteR.position.set(-0.09 - 0.12 * f, 0.88 - 0.02 * f, -0.07 - 0.14 * f);
    this.torso.scale.set(0.23 * (1 + 1.45 * f) * k, 0.3 * (1 + 0.16 * f), 0.16 * (1 + 1.75 * f) * k);
    this.belly.scale.set((0.15 + 0.38 * f) * k, 0.15 + 0.3 * f, (0.12 + 0.4 * f) * k);
    this.belly.position.set(0, 1.12 - 0.02 * f, 0.06 + 0.24 * f);
    this.baseBelly = this.belly.scale.clone();
    this.baseGlute = this.gluteL.scale.clone();
    if (this.dress) this.dress.scale.set((1 + 1.5 * f) * k, 1 + 0.1 * f, (1 + 1.6 * f) * k);
    const hx = 0.11 + 0.17 * f;
    L.hip.position.x = hx;
    R.hip.position.x = -hx;
    const th = (1 + 1.55 * f) * k;
    const sh = (1 + 1.05 * f) * k;
    [L, R].forEach((l) => {
      l.thigh.scale.set(th, 1, th);
      l.shin.scale.set(sh, 1, sh);
      l.shoe.scale.set(0.11 * (1 + 0.4 * f), 0.085, 0.17 * (1 + 0.2 * f));
    });
    const ax = 0.25 + 0.28 * f;
    this.armL.sh.position.set(ax, 1.48 - 0.03 * f, -0.01 * f);
    this.armR.sh.position.set(-ax, 1.48 - 0.03 * f, -0.01 * f);
    const ua = (1 + 1.4 * f) * k;
    const fa = (1 + 1.0 * f) * k;
    [this.armL, this.armR].forEach((a) => {
      a.upper.scale.set(ua, 1, ua);
      a.fore.scale.set(fa, 1, fa);
      a.ball.scale.setScalar(0.085 * (1 + 1.4 * f) * k);
      a.hand.scale.setScalar(0.072 * (1 + 0.45 * f));
    });
    this.neck.scale.set(1 + 1.6 * f, 1 - 0.3 * f, 1 + 1.6 * f);
    this.head.position.y = 1.84 - 0.05 * f;
    const ch = 1 + 1.4 * f;
    this.cheekL.scale.set(0.055 * ch, 0.035 * ch, 0.03 * ch);
    this.cheekR.scale.set(0.055 * ch, 0.035 * ch, 0.03 * ch);
    this.cheekL.position.x = 0.165 + 0.03 * f;
    this.cheekR.position.x = -0.165 - 0.03 * f;
    this.skull.scale.set(0.3 * (1 + 0.12 * f), 0.29, 0.29 * (1 + 0.06 * f));
    if (this.cape) this.cape.position.z = -0.14 - 0.26 * f;
  }

  update(dt) {
    this.time += dt;
    this.modeTime += dt;
    // weight -> shape spring (cartoon inflate overshoot)
    const ft = fatOf(this.weight);
    this.fv += ((ft - this.f) * 110 - this.fv * 11) * dt;
    this.f += this.fv * dt;
    this.t += (thinOf(this.weight) - this.t) * Math.min(1, dt * 8);
    this.applyShape();

    const f = Math.max(0, this.f);
    const B = this.body;
    const L = this.legL;
    const R = this.legR;
    const A = this.armL;
    const C = this.armR;
    // reset pose
    B.position.set(0, 0, 0);
    B.rotation.set(0, 0, 0);
    let bs = 1;
    let squashX = 1;
    let squashY = 1;
    this.head.rotation.set(0, 0, 0);
    this.stars.visible = false;
    let eyesOpen = 1;
    let mouthO = this.mouthOpen > 0;

    const m = this.mode;
    if (m === 'run' || m === 'smash' || m === 'hover' || m === 'stuck') {
      const cad = m === 'stuck' ? 24 : (9.6 - 3.6 * f) * (0.6 + 0.5 * this.speed01) * (m === 'smash' ? 1.3 : 1);
      const prev = this.phase;
      this.phase += dt * cad;
      // footfall -> jiggle impulse
      if (Math.floor(prev / Math.PI) !== Math.floor(this.phase / Math.PI)) {
        this.jig.v -= 2.2 * (0.25 + f);
        this.jig2.v -= 1.8 * (0.25 + f);
      }
      const s = Math.sin(this.phase);
      const c = Math.cos(this.phase);
      const amp = m === 'hover' ? 0 : 0.85 - 0.35 * f;
      L.hip.rotation.set(-s * amp, 0, 0.02 + 0.06 * f);
      R.hip.rotation.set(s * amp, 0, -0.02 - 0.06 * f);
      L.knee.rotation.x = m === 'hover' ? 0.35 : 0.25 + Math.max(0, c) * 1.25 * (1 - 0.3 * f);
      R.knee.rotation.x = m === 'hover' ? 0.35 : 0.25 + Math.max(0, -c) * 1.25 * (1 - 0.3 * f);
      if (m === 'hover') {
        L.hip.rotation.x = -0.25;
        R.hip.rotation.x = -0.25;
        L.hip.rotation.z = 0.12;
        R.hip.rotation.z = -0.12;
      }
      const armAmp = 0.9 - 0.4 * f;
      const out = 0.12 + 0.85 * f;
      if (m === 'smash') {
        A.sh.rotation.set(0.6, 0, out + 0.3);
        C.sh.rotation.set(0.6, 0, -out - 0.3);
        A.elbow.rotation.x = -0.6;
        C.elbow.rotation.x = -0.6;
      } else if (m === 'hover') {
        A.sh.rotation.set(0, 0, 1.2 + Math.sin(this.time * 3) * 0.15);
        C.sh.rotation.set(0, 0, -1.2 + Math.sin(this.time * 3 + 1) * 0.15);
        A.elbow.rotation.x = -0.2;
        C.elbow.rotation.x = -0.2;
      } else if (m === 'stuck') {
        A.sh.rotation.set(-1.4 + s * 0.2, 0, 0.7);
        C.sh.rotation.set(-1.4 - s * 0.2, 0, -0.7);
        A.elbow.rotation.x = -0.3;
        C.elbow.rotation.x = -0.3;
        squashX = 0.86 + Math.sin(this.time * 30) * 0.03;
        this.head.rotation.z = Math.sin(this.time * 20) * 0.12;
        eyesOpen = 0.25;
        mouthO = true;
      } else {
        A.sh.rotation.set(s * armAmp, 0, out);
        C.sh.rotation.set(-s * armAmp, 0, -out);
        A.elbow.rotation.x = -0.9 + 0.4 * f;
        C.elbow.rotation.x = -0.9 + 0.4 * f;
      }
      const bob = Math.abs(c) * (0.06 + 0.04 * f);
      B.position.y = m === 'hover' ? 0.42 + Math.sin(this.time * 4) * 0.04 : bob;
      B.rotation.z = (m === 'hover' ? 0 : s * (0.03 + 0.13 * f)) - this.steer * 0.12;
      B.rotation.x = m === 'smash' ? 0.38 : 0.08 + 0.06 * this.speed01;
      if (this.pony) this.pony.rotation.x = -0.6 + s * 0.15;
      if (this.cape) this.cape.rotation.x = -0.5 - Math.sin(this.time * 14) * 0.12;
    } else if (m === 'idle' || m === 'wave') {
      const br = Math.sin(this.time * 2.2);
      L.hip.rotation.set(0, 0, 0.04 + 0.05 * f);
      R.hip.rotation.set(0, 0, -0.04 - 0.05 * f);
      L.knee.rotation.x = 0.02;
      R.knee.rotation.x = 0.02;
      const out = 0.18 + 0.7 * f;
      A.sh.rotation.set(0.05, 0, out + br * 0.03);
      C.sh.rotation.set(0.05, 0, -out - br * 0.03);
      A.elbow.rotation.x = -0.25;
      C.elbow.rotation.x = -0.25;
      squashY = 1 + br * 0.012;
      // periodic wave + look around
      const w = (this.time % 6) / 6;
      if (m === 'wave' || w < 0.28) {
        const k = m === 'wave' ? 1 : Math.sin((w / 0.28) * Math.PI);
        C.sh.rotation.z = -out - 2.4 * k;
        C.sh.rotation.x = -0.2 * k;
        C.elbow.rotation.z = Math.sin(this.time * 12) * 0.5 * k;
        C.elbow.rotation.x = -0.25 - 0.3 * k;
      } else {
        C.elbow.rotation.z = 0;
      }
      this.head.rotation.y = Math.sin(this.time * 0.7) * 0.25;
      this.head.rotation.z = Math.sin(this.time * 1.1) * 0.05;
      if (this.pony) this.pony.rotation.x = -0.2 + br * 0.05;
      if (this.cape) this.cape.rotation.x = -0.1 + br * 0.03;
    } else if (m === 'dance') {
      const tt = this.modeTime;
      const j = Math.abs(Math.sin(tt * 7));
      B.position.y = j * 0.35;
      squashY = 1 + (j - 0.5) * 0.1;
      L.hip.rotation.set(-0.3 * j, 0, 0.15);
      R.hip.rotation.set(-0.3 * j, 0, -0.15);
      L.knee.rotation.x = 0.6 * j;
      R.knee.rotation.x = 0.6 * j;
      A.sh.rotation.set(0, 0, 2.5 + Math.sin(tt * 14) * 0.3);
      C.sh.rotation.set(0, 0, -2.5 - Math.sin(tt * 14 + 1) * 0.3);
      A.elbow.rotation.x = -0.3;
      C.elbow.rotation.x = -0.3;
      B.rotation.z = Math.sin(tt * 7) * 0.12;
      mouthO = true;
      eyesOpen = 0.35;
      if (this.cape) this.cape.rotation.x = -0.4;
    } else if (m === 'air') {
      L.hip.rotation.set(-1.0, 0, 0.1);
      R.hip.rotation.set(-0.7, 0, -0.1);
      L.knee.rotation.x = 1.5;
      R.knee.rotation.x = 1.1;
      A.sh.rotation.set(-0.3, 0, 2.3 + Math.sin(this.time * 18) * 0.35);
      C.sh.rotation.set(-0.3, 0, -2.3 - Math.sin(this.time * 18) * 0.35);
      A.elbow.rotation.x = -0.4;
      C.elbow.rotation.x = -0.4;
      mouthO = true;
      if (this.cape) this.cape.rotation.x = -1.1;
    } else if (m === 'stumble' || m === 'fall') {
      const tt = this.modeTime;
      B.rotation.x = m === 'fall' ? tt * 6 : -0.35 + Math.sin(tt * 10) * 0.08;
      if (m === 'fall') B.rotation.z = tt * 3;
      L.hip.rotation.set(-0.5 + Math.sin(tt * 18) * 0.5, 0, 0.2);
      R.hip.rotation.set(-0.5 - Math.sin(tt * 18) * 0.5, 0, -0.2);
      L.knee.rotation.x = 0.6;
      R.knee.rotation.x = 0.6;
      A.sh.rotation.set(-0.5, 0, 2.0 + Math.sin(tt * 22) * 0.6);
      C.sh.rotation.set(-0.5, 0, -2.0 - Math.sin(tt * 22) * 0.6);
      A.elbow.rotation.x = -0.4;
      C.elbow.rotation.x = -0.4;
      this.stars.visible = m === 'stumble';
      this.stars.rotation.y = tt * 6;
      this.stars.children.forEach((s) => {
        const a = s.userData.a;
        s.position.set(Math.cos(a) * 0.28, Math.sin(tt * 8 + a) * 0.03, Math.sin(a) * 0.28);
        s.rotation.y = tt * 4;
      });
      eyesOpen = 0.15;
      mouthO = true;
    } else if (m === 'sumo') {
      const p = this.push;
      L.hip.rotation.set(-0.5, 0, 0.55);
      R.hip.rotation.set(-0.5, 0, -0.55);
      L.knee.rotation.x = 1.0;
      R.knee.rotation.x = 1.0;
      B.position.y = -0.18;
      B.rotation.x = 0.35 + p * 0.15;
      const st = Math.sin(this.time * 30) * 0.08 * p;
      A.sh.rotation.set(-1.45 - p * 0.25 + st, 0, 0.45);
      C.sh.rotation.set(-1.45 - p * 0.25 - st, 0, -0.45);
      A.elbow.rotation.x = -0.2 + p * 0.2;
      C.elbow.rotation.x = -0.2 + p * 0.2;
      eyesOpen = 0.35;
      mouthO = p > 0.3;
      this.head.rotation.x = -0.25;
    }

    // jiggle springs (belly + glutes)
    const step = (j, k, c) => {
      j.v += (-k * j.x - c * j.v) * dt;
      j.x += j.v * dt;
    };
    step(this.jig, 260, 9);
    step(this.jig2, 200, 7);
    const jx = Math.max(-0.35, Math.min(0.35, this.jig.x));
    const jx2 = Math.max(-0.35, Math.min(0.35, this.jig2.x));
    const bb = this.baseBelly;
    this.belly.scale.set(bb.x * (1 - jx * 0.18), bb.y * (1 + jx * 0.35), bb.z * (1 - jx * 0.12));
    const bg = this.baseGlute;
    this.gluteL.scale.set(bg.x * (1 - jx2 * 0.15), bg.y * (1 + jx2 * 0.3), bg.z);
    this.gluteR.scale.set(bg.x * (1 - jx2 * 0.15), bg.y * (1 + jx2 * 0.3), bg.z);

    // gulp squash
    if (this.gulp > 0) {
      this.gulp = Math.max(0, this.gulp - dt * 5);
      const gg = Math.sin(this.gulp * Math.PI);
      squashX *= 1 + gg * 0.08;
      squashY *= 1 - gg * 0.06;
      this.head.scale.setScalar(1 + gg * 0.1);
    } else this.head.scale.setScalar(1);
    B.scale.set(squashX * bs, squashY * bs, squashX * bs);

    // face
    this.mouthOpen = Math.max(0, this.mouthOpen - dt);
    this.mouth.visible = mouthO;
    this.smile.visible = !mouthO;
    this.nextBlink -= dt;
    if (this.nextBlink < 0) {
      this.blink = 0.12;
      this.nextBlink = 2 + Math.random() * 3;
    }
    if (this.blink > 0) {
      this.blink -= dt;
      eyesOpen = Math.min(eyesOpen, 0.1);
    }
    this.eyeL.scale.y = 0.055 * eyesOpen;
    this.eyeR.scale.y = 0.055 * eyesOpen;
  }

  // world-space width for collisions (matches config.bodyWidth)
  get width() {
    return 0.72 + 2.1 * Math.max(0, this.f) - 0.2 * this.t;
  }
}
