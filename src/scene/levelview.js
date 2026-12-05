// ---------------------------------------------------------------------------
// Builds all meshes for one level from its spec (track, food, coins, gates,
// obstacles, finish set-pieces) and owns their per-frame animation.
// Gameplay rules live in game.js; this file is visuals only.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { MODELS, JUNK, VEG } from './models.js';
import { toon, toonUnique, textTexture, stripeTexture, checkerTexture } from './materials.js';
import { deckTexture, sideTexture, caneTexture, swirlTexture, beadTube, SPRINKLES, gateFieldTexture, glowTexture } from './candy.js';
import { CONFIG, bodyWidth } from '../config.js';
import { toWorld, yawAt, pitchAt, heightAt } from '../track.js';

const HALF = CONFIG.TRACK_W / 2;
export const FINISH_WALLS = 9;
export const SMASH_COST = (i) => 14 + i * 3.2;
export const SQUEEZE_W = [125, 100, 80, 64, 52, 42, 33, 25, 16];

export function finishLength(goal) {
  return { smash: 10 + FINISH_WALLS * 6 + 18, squeeze: 10 + FINISH_WALLS * 5 + 18, scale: 34, boss: 34 }[goal];
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

function rainbow(i, n) {
  const c = new THREE.Color();
  c.setHSL((i / n) * 0.85, 0.85, 0.66);
  return c;
}

export class LevelView {
  constructor(scene, spec, quality) {
    this.scene = scene;
    this.spec = spec;
    this.quality = quality;
    this.root = new THREE.Group();
    scene.add(this.root);
    this.disposables = [];
    this.time = 0;
    const theme = spec.theme;
    this.total = spec.length + finishLength(spec.goal.type);
    this.buildTrack(theme);
    this.buildFood();
    this.buildGates();
    this.buildWalls();
    this.buildObstacles(theme);
    this.buildKeys();
    this.buildFinish(theme);
  }

  own(x) {
    this.disposables.push(x);
    return x;
  }

  // track space -> world
  W(x, d, y = 0, out = new THREE.Vector3()) {
    return toWorld(this.spec.path, x, d, y, out);
  }
  // put an object on the track at (x, d), lined up with the track direction
  place(obj, x, d, y = 0, pitch = false) {
    this.W(x, d, y, obj.position);
    obj.rotation.order = 'YXZ';
    obj.rotation.y = yawAt(this.spec.path, d);
    if (pitch) obj.rotation.x = pitchAt(this.spec.path, d);
    return obj;
  }

  // a slab along the track between lateral x0..x1 and distances d0..d1
  ribbon(x0, x1, d0, d1, top, bottom, { step = 1, vScale = 5, sides = true } = {}) {
    const pos = [];
    const uv = [];
    const idx = [];
    const n = Math.max(2, Math.ceil((d1 - d0) / step) + 1);
    const v = new THREE.Vector3();
    const strip = (xa, ya, xb, yb, uA, uB) => {
      const base = pos.length / 3;
      for (let i = 0; i < n; i++) {
        const d = d0 + ((d1 - d0) * i) / (n - 1);
        this.W(xa, d, ya, v);
        pos.push(v.x, v.y, v.z);
        uv.push(uA, d / vScale);
        this.W(xb, d, yb, v);
        pos.push(v.x, v.y, v.z);
        uv.push(uB, d / vScale);
      }
      for (let i = 0; i < n - 1; i++) {
        const a = base + i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    };
    strip(x0, top, x1, top, 0, 1); // top
    if (sides && bottom != null) {
      strip(x0, bottom, x0, top, 0, 0.05); // left side (faces -x)
      strip(x1, top, x1, bottom, 0, 0.05); // right side (faces +x)
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return this.own(g);
  }

  dispose() {
    this.scene.remove(this.root);
    this.root.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
    });
    this.disposables.forEach((d) => d.dispose && d.dispose());
  }

  // --------------------------------------------------------------------- track
  // A floating cake bridge: biscuit-tile deck with sprinkles, layered sponge sides with
  // icing drips, candy-cane curbs and pillars, lollipops + gumdrops on the margins,
  // and a giant frosted donut as the finish gate.
  buildTrack(theme) {
    const len = this.total + 30;
    const start = -18;
    const E = HALF + 1.0; // outer deck edge (0.6 m decorative margin outside the curbs)
    const DEPTH = 1.5;
    const night = !!theme.night;
    const sh = this.quality.shadows;
    // deck
    const deckMat = this.own(toonUnique('#ffffff', { map: deckTexture(theme), rimStrength: 0, roughness: 0.7, lift: 0.03 }));
    const deck = new THREE.Mesh(this.ribbon(-E, E, start, start + len, 0, null, { sides: false, vScale: 8 }), deckMat);
    deck.receiveShadow = sh;
    this.root.add(deck);
    // cake sides
    const sideTex = this.own(sideTexture(theme).clone());
    sideTex.needsUpdate = true;
    const sideMat = this.own(toonUnique('#ffffff', { map: sideTex, rimStrength: 0.15, roughness: 0.75, lift: night ? 0.25 : 0.06 }));
    for (const sd of [-1, 1]) {
      const pos = [];
      const uv = [];
      const idx = [];
      const step = 1;
      const n = Math.ceil(len / step) + 1;
      const v = new THREE.Vector3();
      for (let i = 0; i < n; i++) {
        const d = start + (len * i) / (n - 1);
        for (const [y, vv] of [[0.02, 1], [-DEPTH, 0]]) {
          this.W(sd * E, d, y, v);
          pos.push(v.x, v.y, v.z);
          uv.push(d / 5, vv);
        }
      }
      for (let i = 0; i < n - 1; i++) {
        const a = i * 2;
        if (sd > 0) idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        else idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      this.root.add(new THREE.Mesh(this.own(g), sideMat));
    }
    // piped icing along the outer edges
    const icingMat = night ? this.own(new THREE.MeshBasicMaterial({ color: theme.icing })) : toon(theme.icing, { rim: 0.3, roughness: 0.32, lift: 0.08 });
    for (const sd of [-1, 1]) {
      const pts = [];
      for (let d = start; d <= start + len; d += 2) pts.push(this.W(sd * (E - 0.1), d, 0.02));
      const curve = new THREE.CatmullRomCurve3(pts);
      this.root.add(new THREE.Mesh(this.own(beadTube(curve, Math.ceil(len / 0.22), 0.15, { beads: 0.5, depth: 0.35, radial: 8 })), icingMat));
    }
    // candy-cane curbs follow the curves and hills
    const railTex = this.own(caneTexture(theme.caneA, theme.caneB).clone());
    railTex.needsUpdate = true;
    railTex.repeat.set(len / 1.4, 1);
    const railMat = this.own(night ? new THREE.MeshBasicMaterial({ map: railTex }) : toonUnique('#ffffff', { map: railTex, rimStrength: 0.35, roughness: 0.3, lift: 0.05 }));
    [-1, 1].forEach((sd) => {
      const pts = [];
      for (let d = start; d <= start + len; d += 2) pts.push(this.W(sd * (HALF + 0.35), d, 0.2));
      const curve = new THREE.CatmullRomCurve3(pts);
      const r = new THREE.Mesh(this.own(new THREE.TubeGeometry(curve, Math.ceil(len / 1.2), 0.2, 12, false)), railMat);
      r.castShadow = false;
      this.root.add(r);
    });
    // candy pillars down to the sea (taller under hills), with a foam ring at the waterline
    const n = Math.ceil(len / 14) * 2;
    const pilTex = this.own(caneTexture(theme.caneA, theme.caneB).clone());
    pilTex.needsUpdate = true;
    pilTex.repeat.set(2, 3);
    const pil = new THREE.InstancedMesh(this.own(new THREE.CylinderGeometry(0.5, 0.5, 1, 14, 1, true)), this.own(toonUnique('#ffffff', { map: pilTex, rimStrength: 0.2, roughness: 0.35 })), n);
    const foam = new THREE.InstancedMesh(this.own(new THREE.RingGeometry(0.55, 1.15, 24, 1)), this.own(new THREE.MeshBasicMaterial({ color: theme.foam, transparent: true, opacity: 0.75, depthWrite: false })), n);
    this.foam = foam;
    this.foamData = [];
    for (let i = 0; i < n; i++) {
      const sd = i % 2 ? 1 : -1;
      const d = start + Math.floor(i / 2) * 14;
      const top = heightAt(this.spec.path, d) - DEPTH + 0.05;
      const bottom = -6;
      const hgt = Math.max(0.5, top - bottom);
      this.W(sd * (HALF - 0.2), d, 0, _v);
      const px = _v.x;
      const pz = _v.z;
      _v.y = bottom + hgt / 2;
      _m.compose(_v, _q.identity(), _s.set(1, hgt, 1));
      pil.setMatrixAt(i, _m);
      this.foamData.push({ x: px, z: pz, ph: Math.random() * 6 });
    }
    this.root.add(pil);
    foam.frustumCulled = false;
    this.root.add(foam);
    // lollipops on the margins (spin slowly), gumdrops in between
    const lolly = [];
    for (let d = 14, k = 0; d < this.total + 6; d += 15, k++) lolly.push({ d, sd: k % 2 ? 1 : -1, ph: Math.random() * 6 });
    this.lollies = lolly;
    const stickM = new THREE.InstancedMesh(this.own(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 8)), toon('#ffffff', { rim: 0.2, roughness: 0.4 }), Math.max(1, lolly.length));
    const discGeo = this.own(new THREE.CylinderGeometry(0.62, 0.62, 0.16, 32));
    discGeo.rotateX(Math.PI / 2);
    const swA = swirlTexture(theme.jam, '#ffffff');
    const swB = swirlTexture(theme.caneB, '#ffffff');
    const discMats = [swA, swB].map((t) => this.own(night ? new THREE.MeshBasicMaterial({ map: t }) : toonUnique('#ffffff', { map: t, rimStrength: 0.3, roughness: 0.22, lift: 0.06 })));
    this.lollyDiscs = discMats.map((m) => {
      const im = new THREE.InstancedMesh(discGeo, m, Math.max(1, Math.ceil(lolly.length / 2)));
      im.castShadow = sh;
      im.frustumCulled = false;
      this.root.add(im);
      return im;
    });
    lolly.forEach((l, i) => {
      this.W(l.sd * (HALF + 0.7), l.d, 0.85, _v);
      _q.setFromEuler(_e.set(0, yawAt(this.spec.path, l.d), 0));
      _m.compose(_v, _q, _s.set(1, 1, 1));
      stickM.setMatrixAt(i, _m);
      this.W(l.sd * (HALF + 0.7), l.d, 1.95, _v);
      l.pos = _v.clone();
      l.yaw = yawAt(this.spec.path, l.d);
      l.mesh = this.lollyDiscs[i % 2];
      l.slot = Math.floor(i / 2);
    });
    stickM.castShadow = sh;
    stickM.frustumCulled = false;
    this.root.add(stickM);
    this.updateLollies(0);
    const drops = [];
    for (let d = 4; d < this.total + 10; d += 3.75) for (const sd of [-1, 1]) drops.push({ d: d + (sd > 0 ? 1.8 : 0), sd });
    const gum = new THREE.InstancedMesh(this.own(new THREE.SphereGeometry(0.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2)), toon('#ffffff', { rim: 0.35, roughness: 0.25, lift: 0.1 }), drops.length);
    const gc = new THREE.Color();
    drops.forEach((g, i) => {
      this.W(g.sd * (HALF + 0.7), g.d, 0.02, _v);
      _m.compose(_v, _q.identity(), _s.set(1, 1.1, 1));
      gum.setMatrixAt(i, _m);
      gum.setColorAt(i, gc.set(SPRINKLES[i % 6]));
    });
    gum.frustumCulled = false;
    this.root.add(gum);
    // start plate
    const pad = new THREE.Mesh(this.own(new THREE.CylinderGeometry(2.25, 2.25, 0.08, 48)), toon(theme.caneB, { rim: 0, roughness: 0.4 }));
    pad.position.set(0, 0.04, 0);
    pad.receiveShadow = sh;
    this.root.add(pad);
    const padIn = new THREE.Mesh(this.own(new THREE.CylinderGeometry(1.85, 1.85, 0.1, 48)), toon('#ffffff', { rim: 0, roughness: 0.45 }));
    padIn.position.set(0, 0.05, 0);
    padIn.receiveShadow = sh;
    this.root.add(padIn);
    const ring = new THREE.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => new THREE.Vector3(Math.cos((i / 48) * Math.PI * 2) * 2.2, 0.1, Math.sin((i / 48) * Math.PI * 2) * 2.2)), true);
    const pipe = new THREE.Mesh(this.own(beadTube(ring, 160, 0.11, { beads: 0.35, depth: 0.4 })), icingMat);
    this.root.add(pipe);

    // finish: giant frosted donut gate with sprinkles + checkered line
    const L = this.spec.length;
    this.buildDonutGate(L, theme);
    const floorChk = this.own(checkerTexture('#ffffff', '#2a1740', 8));
    floorChk.repeat.set(8, 1);
    const line = new THREE.Mesh(this.own(new THREE.PlaneGeometry(CONFIG.TRACK_W + 0.6, 1.2)), this.own(toonUnique('#ffffff', { map: floorChk, rimStrength: 0 })));
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.012, -L);
    this.root.add(line);
  }

  buildDonutGate(L, theme) {
    const R = HALF + 1.35;
    const r = 0.85;
    const TU = 96;
    const RA = 28;
    const geo = this.own(new THREE.TorusGeometry(R, r, RA, TU));
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const dough = new THREE.Color('#e2a35a');
    const doughDark = new THREE.Color('#c27a38');
    const icing = new THREE.Color(theme.jam === '#18f0ff' ? '#ff5fe0' : '#ff7ab8');
    const c = new THREE.Color();
    const iced = (u, v) => Math.abs(Math.sin(v)) > 0.32 - 0.22 * Math.sin(u * 9) * Math.cos(u * 4);
    for (let j = 0; j <= RA; j++)
      for (let i = 0; i <= TU; i++) {
        const k = j * (TU + 1) + i;
        const u = (i / TU) * Math.PI * 2;
        const v = (j / RA) * Math.PI * 2;
        if (iced(u, v)) c.copy(icing);
        else c.copy(dough).lerp(doughDark, Math.max(0, -Math.cos(v)) * 0.6);
        c.toArray(col, k * 3);
        // icing sits slightly proud of the dough
        if (iced(u, v)) {
          const x = pos.getX(k);
          const y = pos.getY(k);
          const z = pos.getZ(k);
          const cx = Math.cos(u) * R;
          const cy = Math.sin(u) * R;
          pos.setXYZ(k, cx + (x - cx) * 1.04, cy + (y - cy) * 1.04, z * 1.04);
        }
      }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const g = new THREE.Group();
    this.place(g, 0, L, 0.9);
    const donut = new THREE.Mesh(geo, toon('#ffffff', { vertexColors: true, rim: 0.3, roughness: 0.35, lift: 0.05 }));
    donut.castShadow = this.quality.shadows;
    g.add(donut);
    // sprinkles on the icing
    const N = 170;
    const sp = new THREE.InstancedMesh(this.own(new THREE.CapsuleGeometry(0.045, 0.16, 2, 6)), toon('#ffffff', { rim: 0.2, roughness: 0.3 }), N);
    const P = new THREE.Vector3();
    const Nn = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const q2 = new THREE.Quaternion();
    let k = 0;
    let tries = 0;
    while (k < N && tries++ < 4000) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      if (!iced(u, v) || Math.abs(Math.sin(v)) < 0.45) continue;
      const cx = Math.cos(u) * R;
      const cy = Math.sin(u) * R;
      Nn.set(Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v));
      P.set(cx, cy, 0).addScaledVector(Nn, r * 1.05);
      _q.setFromUnitVectors(up, Nn);
      q2.setFromAxisAngle(Nn, Math.random() * Math.PI);
      _q.premultiply(q2);
      // lie flat on the surface: rotate the capsule 90deg around a tangent
      const t = new THREE.Vector3().crossVectors(Nn, up).normalize();
      if (t.lengthSq() < 0.01) t.set(1, 0, 0);
      const lay = new THREE.Quaternion().setFromAxisAngle(t, Math.PI / 2);
      _q.premultiply(lay);
      _m.compose(P, _q, _s.set(1, 1, 1));
      sp.setMatrixAt(k, _m);
      sp.setColorAt(k, new THREE.Color(SPRINKLES[k % SPRINKLES.length]));
      k++;
    }
    sp.count = k;
    g.add(sp);
    this.root.add(g);
    this.donutGate = g;
  }

  updateLollies(t) {
    if (!this.lollies) return;
    for (const l of this.lollies) {
      _q.setFromEuler(_e.set(0, l.yaw, Math.sin(t * 0.8 + l.ph) * 0.25 + t * 0.6 * l.sd));
      _m.compose(l.pos, _q, _s.set(1, 1, 1));
      l.mesh.setMatrixAt(l.slot, _m);
    }
    this.lollyDiscs.forEach((m) => (m.instanceMatrix.needsUpdate = true));
  }

  // ---------------------------------------------------------------- food + coins
  buildFood() {
    const spec = this.spec;
    this.foodMeshes = {};
    const mat = toon('#ffffff', { vertexColors: true, rim: 0.3, roughness: 0.36 });
    const byKind = {};
    spec.items.forEach((it, i) => {
      (byKind[it.k] = byKind[it.k] || []).push(i);
    });
    Object.keys(byKind).forEach((k) => {
      const ids = byKind[k];
      const im = new THREE.InstancedMesh(MODELS[k], mat, ids.length);
      im.castShadow = this.quality.shadows;
      im.frustumCulled = false;
      ids.forEach((itemIdx, j) => {
        const it = spec.items[itemIdx];
        it.mesh = im;
        it.slot = j;
        it.alive = true;
        it.junk = JUNK.includes(it.k);
        it.anim = 0;
        it.phase = Math.random() * 6;
      });
      this.foodMeshes[k] = im;
      this.root.add(im);
    });
    const coinMat = toon('#ffffff', { vertexColors: true, rim: 0.45, roughness: 0.26, metalness: 0.55 });
    this.coinMesh = new THREE.InstancedMesh(MODELS.coin, coinMat, Math.max(1, spec.coins.length));
    this.coinMesh.frustumCulled = false;
    this.coinMesh.castShadow = this.quality.shadows;
    spec.coins.forEach((c, j) => {
      c.slot = j;
      c.alive = true;
      c.anim = 0;
    });
    if (!spec.coins.length) this.coinMesh.count = 0;
    this.root.add(this.coinMesh);
  }

  // ---------------------------------------------------------------------- gates
  buildGates() {
    const theme = this.spec.theme;
    const postGeo = this.own(new THREE.CylinderGeometry(0.16, 0.16, 2.9, 14));
    const capGeo = this.own(new THREE.SphereGeometry(0.26, 16, 12));
    const caneT = this.own(caneTexture('#ffffff', theme.caneB).clone());
    caneT.needsUpdate = true;
    caneT.repeat.set(1, 3);
    const postMat = this.own(toonUnique('#ffffff', { map: caneT, rimStrength: 0.3, roughness: 0.3 }));
    const capMat = toon('#ffd23f', { rim: 0.4, roughness: 0.2, metalness: 0.35 });
    const fieldTex = gateFieldTexture();
    const glowTex = glowTexture();
    this.spec.gates.forEach((g) => {
      const group = new THREE.Group();
      this.place(group, 0, g.d);
      const n = g.opts.length;
      const w = CONFIG.TRACK_W / n;
      g.panels = [];
      for (let i = 0; i <= n; i++) {
        const p = new THREE.Mesh(postGeo, postMat);
        p.position.set(-HALF + i * w, 1.45, 0);
        p.castShadow = this.quality.shadows;
        group.add(p);
        const c = new THREE.Mesh(capGeo, capMat);
        c.position.set(-HALF + i * w, 3.0, 0);
        group.add(c);
      }
      g.opts.forEach((o, i) => {
        const cx = -HALF + w * (i + 0.5);
        const mat = this.own(new THREE.MeshBasicMaterial({ color: '#3ddc97', map: fieldTex, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
        const panel = new THREE.Mesh(this.own(new THREE.PlaneGeometry(w - 0.3, 2.7)), mat);
        panel.position.set(cx, 1.4, 0);
        group.add(panel);
        const frameMat = this.own(toonUnique('#3ddc97', { rimStrength: 0.35, roughness: 0.22, lift: 0.08 }));
        const top = new THREE.Mesh(this.own(new THREE.CapsuleGeometry(0.17, w - 0.6, 4, 12)), frameMat);
        top.rotation.z = Math.PI / 2;
        top.position.set(cx, 2.8, 0);
        top.castShadow = this.quality.shadows;
        group.add(top);
        const glowMat = this.own(new THREE.MeshBasicMaterial({ color: '#3ddc97', map: glowTex, transparent: true, opacity: 0.55, depthWrite: false }));
        const glow = new THREE.Mesh(this.own(new THREE.PlaneGeometry(w - 0.2, 3.2)), glowMat);
        glow.rotation.x = -Math.PI / 2;
        glow.position.set(cx, 0.03, 0.6);
        group.add(glow);
        const label = o.op === '?' ? '?' : `${o.op}${o.v}`;
        const tex = this.own(textTexture(label, { w: 512, h: 256, size: 170, strokeW: 22 }));
        const lab = new THREE.Mesh(this.own(new THREE.PlaneGeometry(Math.min(w - 0.4, 3.2), Math.min(w - 0.4, 3.2) / 2)), this.own(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })));
        lab.position.set(cx, 1.65, 0.05);
        lab.renderOrder = 3;
        group.add(lab);
        g.panels.push({ x0: -HALF + w * i, x1: -HALF + w * (i + 1), cx, mat, frameMat, glowMat, panel, lab, opt: o });
      });
      g.group = group;
      g.used = false;
      this.root.add(group);
    });
  }

  setGateColors(g, colors) {
    g.panels.forEach((p, i) => {
      p.mat.color.set(colors[i]);
      p.frameMat.color.set(colors[i]);
      if (p.glowMat) p.glowMat.color.set(colors[i]);
    });
  }

  // --------------------------------------------------------------------- walls
  makeBlockWall(x0, x1, d, rows, colorA, colorB, depth = 0.9) {
    const holder = new THREE.Group();
    this.place(holder, 0, d);
    this.root.add(holder);
    const z = 0;
    const width = x1 - x0;
    const cols = Math.max(1, Math.round(width / 0.95));
    const bw = width / cols;
    const bh = 0.62;
    const n = cols * rows;
    const geo = this.own(new THREE.BoxGeometry(bw * 0.96, bh * 0.94, depth));
    const im = new THREE.InstancedMesh(geo, toon('#ffffff', { rim: 0.2 }), n);
    im.castShadow = this.quality.shadows;
    im.frustumCulled = false;
    const blocks = [];
    const cA = new THREE.Color(colorA);
    const cB = new THREE.Color(colorB);
    let k = 0;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const off = r % 2 ? bw * 0.25 : -bw * 0.25;
        const x = x0 + bw * (c + 0.5) + (c === 0 || c === cols - 1 ? 0 : off * 0.0);
        const b = { x, y: bh * (r + 0.5), z, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, wx: 0, wy: 0, wz: 0, live: true, s: 1 };
        blocks.push(b);
        im.setColorAt(k, (r + c) % 2 ? cA : cB);
        k++;
      }
    const wall = { im, blocks, broken: false, x0, x1, z, rows, holder };
    this.updateWall(wall, 0);
    holder.add(im);
    return wall;
  }

  updateWall(wall, dt) {
    let anyMoving = false;
    wall.blocks.forEach((b, i) => {
      if (wall.broken && b.live) {
        b.vy -= 22 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        b.rx += b.wx * dt;
        b.ry += b.wy * dt;
        b.rz += b.wz * dt;
        if (b.y < -6) {
          b.live = false;
          b.s = 0;
        }
        anyMoving = true;
      }
      _e.set(b.rx, b.ry, b.rz);
      _q.setFromEuler(_e);
      _v.set(b.x, b.y, b.z);
      _s.setScalar(b.s);
      _m.compose(_v, _q, _s);
      wall.im.setMatrixAt(i, _m);
    });
    wall.im.instanceMatrix.needsUpdate = true;
    return anyMoving;
  }

  breakWall(wall, px, power = 1) {
    wall.broken = true;
    wall.blocks.forEach((b) => {
      const dx = b.x - px;
      b.vx = dx * (1.5 + Math.random() * 2) * power + (Math.random() - 0.5) * 3;
      b.vy = (4 + Math.random() * 7) * power;
      b.vz = -(6 + Math.random() * 10) * power;
      b.wx = (Math.random() - 0.5) * 14;
      b.wy = (Math.random() - 0.5) * 14;
      b.wz = (Math.random() - 0.5) * 14;
    });
  }

  buildWalls() {
    this.spec.walls.forEach((w, i) => {
      const view = this.makeBlockWall(w.x0, w.x1, w.d, 4, '#ffb3d1', '#ff8fc0');
      w.view = view;
      const tex = this.own(textTexture(`${w.req}`, { w: 384, h: 192, bg: '#2a1740', fg: '#ffd23f', size: 120, strokeW: 0, stroke: null, radius: 60, sub: null }));
      const sign = new THREE.Mesh(this.own(new THREE.PlaneGeometry(1.8, 0.9)), this.own(new THREE.MeshBasicMaterial({ map: tex, transparent: true })));
      this.place(sign, (w.x0 + w.x1) / 2, w.d - 0.46, 3.05);
      this.root.add(sign);
      w.sign = sign;
      w.hit = false;
    });
  }

  // ----------------------------------------------------------------- obstacles
  buildObstacles(theme) {
    const S = this.spec;
    const ballMat = toon('#ffffff', { vertexColors: true, rim: 0.35 });
    S.balls.forEach((b) => {
      const m = new THREE.Mesh(MODELS.ball, ballMat);
      m.castShadow = this.quality.shadows;
      m.scale.setScalar(1.0);
      this.root.add(m);
      b.mesh = m;
      b.pos = new THREE.Vector3();
      b.hit = false;
    });
    // hammers
    const frameMat = toon('#ffffff', { rim: 0.3 });
    const armGeo = this.own(new THREE.CylinderGeometry(0.12, 0.12, 4.4, 10));
    armGeo.translate(0, -2.2, 0);
    const hm = toon('#ffffff', { vertexColors: true, rim: 0.3 });
    S.hammers.forEach((h) => {
      const g = new THREE.Group();
      this.place(g, 0, h.d);
      [-1, 1].forEach((s) => {
        const p = new THREE.Mesh(this.own(new THREE.CylinderGeometry(0.22, 0.22, 6.3, 10)), frameMat);
        p.position.set(s * (HALF + 0.5), 3.15, 0);
        p.castShadow = this.quality.shadows;
        g.add(p);
      });
      const bar = new THREE.Mesh(this.own(new THREE.BoxGeometry(CONFIG.TRACK_W + 1.4, 0.4, 0.4)), toon(theme.rail, { rim: 0.3 }));
      bar.position.y = 6.3;
      g.add(bar);
      const pivot = new THREE.Group();
      pivot.position.y = 6.1;
      g.add(pivot);
      const arm = new THREE.Mesh(armGeo, frameMat);
      pivot.add(arm);
      const head = new THREE.Mesh(MODELS.hammerHead, hm);
      head.position.y = -4.6;
      head.rotation.y = Math.PI / 2;
      head.castShadow = this.quality.shadows;
      pivot.add(head);
      h.group = g;
      h.pivot = pivot;
      h.headPos = new THREE.Vector3();
      h.hit = false;
      this.root.add(g);
    });
    // gaps: rows of cake pillars
    const pm = toon('#ffffff', { vertexColors: true, rim: 0.25 });
    S.gaps.forEach((gp) => {
      const xs = [];
      for (let x = gp.x - gp.w / 2 - 0.5; x > -HALF - 0.2; x -= 1.0) xs.push(x);
      for (let x = gp.x + gp.w / 2 + 0.5; x < HALF + 0.2; x += 1.0) xs.push(x);
      const im = new THREE.InstancedMesh(MODELS.pillar, pm, xs.length);
      im.castShadow = this.quality.shadows;
      im.frustumCulled = false;
      xs.forEach((x, i) => {
        this.W(x, gp.d, 0, _v);
        _q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawAt(this.spec.path, gp.d));
        _m.compose(_v, _q, _s.set(1, 1, 1));
        im.setMatrixAt(i, _m);
      });
      this.root.add(im);
      gp.im = im;
      gp.done = false;
      // gap width marker arrows
      const tex = this.own(textTexture('◀ ▶', { w: 256, h: 128, size: 90, fg: '#ffffff', strokeW: 14 }));
      const mk = new THREE.Mesh(this.own(new THREE.PlaneGeometry(gp.w, gp.w / 2)), this.own(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })));
      this.place(mk, gp.x, gp.d, 2.9);
      this.root.add(mk);
    });
    // pads
    S.pads.forEach((p) => {
      const tex = this.own(this.padTexture(p.kind));
      tex.repeat.set(1, p.len / 4);
      const mat = this.own(new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95 }));
      tex.repeat.set(1, 1);
      const m = new THREE.Mesh(this.ribbon(p.x0, p.x1, p.d, p.d + p.len, 0.02, null, { step: 0.5, vScale: 4, sides: false }), mat);
      this.root.add(m);
      p.tex = tex;
      // sign
      const st = this.own(textTexture(p.kind === 'gym' ? 'GYM' : 'BUFFET', { w: 512, h: 160, bg: p.kind === 'gym' ? '#2f8cff' : '#ff8c42', size: 110, radius: 50, border: '#2a1740' }));
      const sign = new THREE.Mesh(this.own(new THREE.PlaneGeometry(2.2, 0.69)), this.own(new THREE.MeshBasicMaterial({ map: st, transparent: true })));
      this.place(sign, (p.x0 + p.x1) / 2, p.d, 2.7);
      this.root.add(sign);
    });
    // ramps
    const rampShape = new THREE.Shape();
    rampShape.moveTo(0, 0);
    rampShape.lineTo(4.2, 0);
    rampShape.lineTo(4.2, 1.35);
    rampShape.lineTo(0, 0);
    const rampGeo = this.own(new THREE.ExtrudeGeometry(rampShape, { depth: 2.6, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 }));
    rampGeo.translate(0, 0, -1.3);
    rampGeo.rotateY(Math.PI / 2);
    const rampTex = this.own(stripeTexture('#ff5fa2', '#ffd23f', 2, 32));
    rampTex.repeat.set(1, 3);
    S.ramps.forEach((r) => {
      const m = new THREE.Mesh(rampGeo, toon('#ff7ab8', { rim: 0.3 }));
      this.place(m, r.x, r.d, 0, true);
      m.castShadow = this.quality.shadows;
      m.receiveShadow = this.quality.shadows;
      this.root.add(m);
      r.used = false;
    });
    // power-ups
    const bubbleMat = this.own(new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.25, depthWrite: false }));
    const pmat = toon('#ffffff', { vertexColors: true, rim: 0.5 });
    S.powers.forEach((p) => {
      const g = new THREE.Group();
      this.place(g, p.x, p.d, 1.2);
      p.baseY = g.position.y - 1.2;
      const m = new THREE.Mesh(p.kind === 'board' ? MODELS.board : MODELS.magnet, pmat);
      if (p.kind === 'board') m.scale.setScalar(0.8);
      g.add(m);
      const b = new THREE.Mesh(this.own(new THREE.SphereGeometry(0.95, 20, 14)), bubbleMat);
      g.add(b);
      this.root.add(g);
      p.group = g;
      p.model = m;
      p.taken = false;
    });
  }

  buildKeys() {
    const mat = toon('#ffffff', { vertexColors: true, rim: 0.6 });
    const ringMat = this.own(new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }));
    const ringGeo = this.own(new THREE.RingGeometry(0.55, 0.75, 32));
    this.spec.keys.forEach((k) => {
      const g = new THREE.Group();
      this.place(g, k.x, k.d, 1.3);
      k.baseY = g.position.y - 1.3;
      const m = new THREE.Mesh(MODELS.key, mat);
      m.scale.setScalar(1.6);
      m.castShadow = this.quality.shadows;
      g.add(m);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      g.add(ring);
      this.root.add(g);
      k.group = g;
      k.model = m;
      k.ring = ring;
      k.taken = false;
    });
  }

  padTexture(kind) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = kind === 'gym' ? '#2f8cff' : '#ff8c42';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = kind === 'gym' ? '#9fd0ff' : '#ffd23f';
    g.lineWidth = 14;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (let i = 0; i < 2; i++) {
      const y = 40 + i * 64;
      g.beginPath();
      if (kind === 'gym') {
        g.moveTo(24, y);
        g.lineTo(64, y - 28);
        g.lineTo(104, y);
      } else {
        g.moveTo(24, y - 28);
        g.lineTo(64, y);
        g.lineTo(104, y - 28);
      }
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }

  // -------------------------------------------------------------------- finish
  buildFinish(theme) {
    const L = this.spec.length;
    const type = this.spec.goal.type;
    this.finish = { type };
    if (type === 'smash') {
      this.finish.walls = [];
      for (let i = 0; i < FINISH_WALLS; i++) {
        const d = L + 10 + i * 6;
        const c = rainbow(i, FINISH_WALLS);
        const c2 = c.clone().offsetHSL(0, 0, -0.08);
        const rows = 4 + Math.floor(i / 3);
        const wv = this.makeBlockWall(-HALF, HALF, d, rows, '#' + c.getHexString(), '#' + c2.getHexString(), 1.0);
        const tex = this.own(textTexture(`x${i + 2}`, { w: 256, h: 128, size: 110, fg: '#ffffff', strokeW: 18 }));
        const sign = new THREE.Mesh(this.own(new THREE.PlaneGeometry(2.0, 1.0)), this.own(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })));
        sign.position.set(0, rows * 0.62 + 0.75, -d + 0.52);
        sign.renderOrder = 3;
        this.root.add(sign);
        // floor stripe
        const fl = new THREE.Mesh(this.own(new THREE.PlaneGeometry(CONFIG.TRACK_W, 6)), toon('#' + c.getHexString(), { rim: 0 }));
        fl.rotation.x = -Math.PI / 2;
        fl.position.set(0, 0.01, -(d + 3));
        fl.receiveShadow = this.quality.shadows;
        this.root.add(fl);
        this.finish.walls.push({ d, view: wv, sign, mult: i + 2, cost: SMASH_COST(i) });
      }
    } else if (type === 'squeeze') {
      this.finish.doors = [];
      for (let i = 0; i < FINISH_WALLS; i++) {
        const d = L + 10 + i * 5;
        const w = bodyWidth(SQUEEZE_W[i]) + 0.03;
        const c = '#' + rainbow(i, FINISH_WALLS).getHexString();
        const g = new THREE.Group();
        g.position.z = -d;
        const sideW = HALF + 0.4 - w / 2;
        // translucent "jelly" doors so the runner stays visible behind them
        const mat = this.own(toonUnique(c, { rimStrength: 0.45, transparent: true, opacity: 0.62, depthWrite: false }));
        [-1, 1].forEach((s) => {
          const b = new THREE.Mesh(this.own(new THREE.BoxGeometry(sideW, 2.5, 0.6)), mat);
          b.position.set(s * (w / 2 + sideW / 2), 1.25, 0);
          b.renderOrder = 2;
          g.add(b);
          const post = new THREE.Mesh(this.own(new THREE.CylinderGeometry(0.13, 0.13, 2.7, 10)), toon('#ffffff', { rim: 0.3 }));
          post.position.set(s * (w / 2 + 0.05), 1.35, 0.32);
          post.castShadow = this.quality.shadows;
          g.add(post);
        });
        const lintel = new THREE.Mesh(this.own(new THREE.BoxGeometry(w + 0.5, 0.22, 0.22)), toon('#ffffff', { rim: 0.3 }));
        lintel.position.set(0, 2.62, 0.32);
        g.add(lintel);
        const tex = this.own(textTexture(`x${i + 2}`, { w: 256, h: 128, size: 110, fg: '#ffffff', strokeW: 18 }));
        const sign = new THREE.Mesh(this.own(new THREE.PlaneGeometry(1.3, 0.65)), this.own(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })));
        sign.position.set(0, 3.15, 0.36);
        sign.renderOrder = 3;
        g.add(sign);
        this.root.add(g);
        this.finish.doors.push({ d, w, group: g, mult: i + 2, wob: 0 });
      }
    } else if (type === 'scale') {
      const d = L + 16;
      this.finish.d = d;
      const g = new THREE.Group();
      g.position.z = -d;
      const base = new THREE.Mesh(this.own(new THREE.BoxGeometry(4.2, 0.5, 4.2)), toon('#ffffff', { rim: 0.3 }));
      base.position.y = 0.25;
      base.castShadow = base.receiveShadow = this.quality.shadows;
      g.add(base);
      const top = new THREE.Mesh(this.own(new THREE.BoxGeometry(3.6, 0.16, 3.6)), toon(theme.rail, { rim: 0.2 }));
      top.position.y = 0.55;
      top.receiveShadow = this.quality.shadows;
      g.add(top);
      this.finish.plate = top;
      // dial
      const dialTex = this.own(this.dialTexture(this.spec.goal.target));
      const dial = new THREE.Mesh(this.own(new THREE.CylinderGeometry(2.6, 2.6, 0.4, 48)), toon('#ffffff', { rim: 0.2 }));
      dial.rotation.x = Math.PI / 2;
      dial.position.set(0, 5.2, -3.2);
      g.add(dial);
      const face = new THREE.Mesh(this.own(new THREE.CircleGeometry(2.55, 48)), this.own(new THREE.MeshBasicMaterial({ map: dialTex })));
      face.position.set(0, 5.2, -2.99);
      g.add(face);
      const rim = new THREE.Mesh(this.own(new THREE.TorusGeometry(2.62, 0.22, 10, 48)), toon(theme.rail, { rim: 0.4 }));
      rim.position.copy(dial.position);
      g.add(rim);
      const stand = new THREE.Mesh(this.own(new THREE.BoxGeometry(0.5, 3.2, 0.5)), toon('#ffffff', { rim: 0.2 }));
      stand.position.set(0, 1.9, -3.2);
      g.add(stand);
      const needle = new THREE.Group();
      needle.position.set(0, 5.2, -2.95);
      const nm = new THREE.Mesh(this.own(new THREE.BoxGeometry(0.14, 2.1, 0.08)), toon('#ff3355', { rim: 0 }));
      nm.position.y = 0.9;
      needle.add(nm);
      const hub = new THREE.Mesh(this.own(new THREE.CylinderGeometry(0.25, 0.25, 0.2, 20)), toon('#2a1740', { rim: 0 }));
      hub.rotation.x = Math.PI / 2;
      needle.add(hub);
      g.add(needle);
      this.finish.needle = needle;
      this.finish.needleAngle = this.weightToAngle(0);
      needle.rotation.z = this.finish.needleAngle;
      this.root.add(g);
    } else if (type === 'boss') {
      const d = L + 16;
      this.finish.d = d;
      const ring = new THREE.Mesh(this.own(new THREE.CylinderGeometry(7, 7.4, 0.8, 48)), toon('#f1d7a6', { rim: 0.15 }));
      ring.position.set(0, -0.38, -d);
      ring.receiveShadow = this.quality.shadows;
      this.root.add(ring);
      const rope = new THREE.Mesh(this.own(new THREE.TorusGeometry(5.6, 0.16, 8, 64)), toon('#ffffff', { rim: 0 }));
      rope.rotation.x = Math.PI / 2;
      rope.position.set(0, 0.05, -d);
      this.root.add(rope);
      const mid = new THREE.Mesh(this.own(new THREE.TorusGeometry(1.0, 0.07, 6, 32)), toon('#ff4d6d', { rim: 0 }));
      mid.rotation.x = Math.PI / 2;
      mid.position.set(0, 0.03, -d);
      this.root.add(mid);
      // banners
      for (let i = 0; i < 4; i++) {
        const a = [200, 245, 295, 340][i] * (Math.PI / 180);
        const p = new THREE.Mesh(this.own(new THREE.CylinderGeometry(0.14, 0.14, 5, 8)), toon('#2a1740', { rim: 0 }));
        p.position.set(Math.cos(a) * 6.6, 2.5, -d + Math.sin(a) * 6.6);
        this.root.add(p);
        const f = new THREE.Mesh(this.own(new THREE.PlaneGeometry(1.2, 2.4)), this.own(toonUnique(i % 2 ? '#ff4d6d' : '#ffd23f', { side: THREE.DoubleSide, rimStrength: 0 })));
        f.position.set(Math.cos(a) * 6.6 + 0.65, 3.6, -d + Math.sin(a) * 6.6);
        this.root.add(f);
      }
    }
  }

  weightToAngle(w) {
    // dial: 0 at -135deg (left), 300 at +135deg (right). rotation.z positive = counter-clockwise.
    const t = Math.max(0, Math.min(1, w / 300));
    return (0.75 - t * 1.5) * Math.PI;
  }

  dialTexture(target) {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#fffaf0';
    g.beginPath();
    g.arc(256, 256, 256, 0, Math.PI * 2);
    g.fill();
    const ang = (w) => -Math.PI / 2 - (0.75 - (Math.max(0, Math.min(300, w)) / 300) * 1.5) * Math.PI; // canvas angle (clockwise)
    const zone = (a, b, col, r0 = 150, r1 = 235) => {
      g.beginPath();
      g.arc(256, 256, r1, ang(a), ang(b));
      g.arc(256, 256, r0, ang(b), ang(a), true);
      g.closePath();
      g.fillStyle = col;
      g.fill();
    };
    zone(0, 300, '#e9e3ff');
    zone(target - 30, target + 30, '#ffd23f');
    zone(target - 15, target + 15, '#7cf0a8');
    zone(target - 5, target + 5, '#ff5fa2');
    g.strokeStyle = '#2a1740';
    g.fillStyle = '#2a1740';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let w = 0; w <= 300; w += 10) {
      const a = ang(w);
      const big = w % 50 === 0;
      g.lineWidth = big ? 8 : 4;
      g.beginPath();
      g.moveTo(256 + Math.cos(a) * (big ? 190 : 210), 256 + Math.sin(a) * (big ? 190 : 210));
      g.lineTo(256 + Math.cos(a) * 238, 256 + Math.sin(a) * 238);
      g.stroke();
      if (big) {
        g.font = '44px "Lilita One", sans-serif';
        g.fillText(String(w), 256 + Math.cos(a) * 140, 256 + Math.sin(a) * 140);
      }
    }
    g.font = '64px "Lilita One", sans-serif';
    g.fillStyle = '#ff3355';
    g.fillText(`${target}`, 256, 360);
    g.font = '30px "Lilita One", sans-serif';
    g.fillStyle = '#2a1740';
    g.fillText('TARGET', 256, 410);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  // -------------------------------------------------------------------- update
  update(dt, playerD) {
    this.updateLollies(this.time);
    if (this.foam) {
      this.foamData.forEach((f, i) => {
        const k = 1 + Math.sin(this.time * 1.6 + f.ph) * 0.12;
        _v.set(f.x, -2.33, f.z);
        _q.setFromEuler(_e.set(-Math.PI / 2, 0, this.time * 0.2 + f.ph));
        _m.compose(_v, _q, _s.set(k, k, k));
        this.foam.setMatrixAt(i, _m);
      });
      this.foam.instanceMatrix.needsUpdate = true;
    }
    this.time += dt;
    const t = this.time;
    const S = this.spec;
    const near = (d) => d > playerD - 12 && d < playerD + 140;
    // food
    for (let i = 0; i < S.items.length; i++) {
      const it = S.items[i];
      if (!it.alive && it.anim <= 0) continue;
      if (!near(it.d) && it.alive) {
        if (!it.parked) {
          _m.makeScale(0, 0, 0);
          it.mesh.setMatrixAt(it.slot, _m);
          it.parked = true;
        }
        continue;
      }
      it.parked = false;
      this.W(it.x, it.d, 0.3 + it.y * 1.3 + Math.sin(t * 3 + it.phase) * 0.12, _v);
      let x = _v.x;
      let y = _v.y;
      let z = _v.z;
      let sc = 1.45;
      if (!it.alive) {
        // fly into mouth
        it.anim -= dt;
        const k = 1 - Math.max(0, it.anim) / 0.18;
        x += (it.tx - x) * k;
        y += (it.ty - y) * k;
        z += (it.tz - z) * k;
        sc *= 1 - k * 0.9;
        if (it.anim <= 0) sc = 0;
      }
      _e.set(it.k === 'donut' || it.k === 'melon' ? 0 : 0.25, t * 1.6 + it.phase, 0);
      _q.setFromEuler(_e);
      _v.set(x, y, z);
      _s.setScalar(sc);
      _m.compose(_v, _q, _s);
      it.mesh.setMatrixAt(it.slot, _m);
    }
    Object.values(this.foodMeshes).forEach((m) => (m.instanceMatrix.needsUpdate = true));
    // coins
    for (let i = 0; i < S.coins.length; i++) {
      const c = S.coins[i];
      if (!c.alive && c.anim <= 0) continue;
      let sc = 1.25;
      this.W(c.x, c.d, c.y + Math.sin(t * 4 + i) * 0.08, _v);
      let x = _v.x;
      let y = _v.y;
      let z = _v.z;
      if (!c.alive) {
        c.anim -= dt;
        const k = 1 - Math.max(0, c.anim) / 0.2;
        x += (c.tx - x) * k;
        y += (c.ty + 1.5 - y) * k;
        z += (c.tz - z) * k;
        sc = 1 - k;
        if (c.anim <= 0) sc = 0;
      }
      if (!near(c.d) && c.alive) sc = 0;
      _e.set(0, t * 4 + i * 0.3, 0);
      _q.setFromEuler(_e);
      _v.set(x, y, z);
      _s.setScalar(sc);
      _m.compose(_v, _q, _s);
      this.coinMesh.setMatrixAt(c.slot, _m);
    }
    this.coinMesh.instanceMatrix.needsUpdate = true;
    // walls
    S.walls.forEach((w) => {
      if (w.view.broken) this.updateWall(w.view, dt);
    });
    if (this.finish.walls) this.finish.walls.forEach((w) => w.view.broken && this.updateWall(w.view, dt));
    // balls
    S.balls.forEach((b) => {
      const x = Math.sin(t * b.freq + b.phase) * b.amp;
      const y = 1.0 + Math.abs(Math.sin(t * 3.2 + b.phase)) * 1.3;
      b.pos.set(x, y, -b.d);
      this.W(x, b.d, y, b.mesh.position);
      b.mesh.rotation.z = -x * 1.2;
      b.mesh.rotation.x = t * 2;
    });
    // hammers
    S.hammers.forEach((h) => {
      const a = Math.sin(t * h.speed + h.phase) * 1.05;
      h.pivot.rotation.z = a;
      h.headPos.set(Math.sin(a) * 4.6, 6.1 - Math.cos(a) * 4.6, -h.d);
    });
    // pads scroll
    S.pads.forEach((p) => {
      p.tex.offset.y += dt * (p.kind === 'gym' ? 1.2 : -1.2);
    });
    // keys
    S.keys.forEach((k) => {
      if (k.taken) return;
      k.group.position.y = k.baseY + 1.35 + Math.sin(t * 2.6) * 0.18;
      k.model.rotation.y = t * 2.2;
      k.ring.rotation.z = t;
      k.ring.scale.setScalar(1 + Math.sin(t * 5) * 0.08);
    });
    // power-ups
    S.powers.forEach((p) => {
      if (p.taken) return;
      p.group.position.y = p.baseY + 1.2 + Math.sin(t * 3) * 0.2;
      p.model.rotation.y = t * 2;
    });
    // squeeze door wobble
    if (this.finish.doors)
      this.finish.doors.forEach((d) => {
        if (d.wob > 0) {
          d.wob = Math.max(0, d.wob - dt * 2);
          d.group.scale.x = 1 + Math.sin(d.wob * 30) * 0.06 * d.wob;
          d.group.rotation.z = Math.sin(d.wob * 25) * 0.02 * d.wob;
        }
      });
  }
}
