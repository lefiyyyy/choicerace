// ---------------------------------------------------------------------------
// Game runtime: renderer, camera, player physics, pickups, gates, obstacles,
// power-ups, fever, finish set-pieces and the sumo boss.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { CONFIG, SKINS, bodyWidth, fatOf, GOALS, lookFor } from './config.js';
import { generateLevel, applyOp, rollMystery } from './level.js';
import { buildModels, MODELS, FOOD_COLORS } from './scene/models.js';
import { Character } from './scene/character.js';
import { World } from './scene/world.js';
import { LevelView, FINISH_WALLS, finishLength } from './scene/levelview.js';
import { FX } from './scene/fx.js';
import { toon } from './scene/materials.js';
import { Post } from './scene/post.js';
import { Audio } from './audio.js';
import { SDK } from './sdk.js';
import { Save } from './save.js';
import { toWorld, yawAt, heightAt, pathAt } from './track.js';

const HALF = CONFIG.TRACK_W / 2;
const _fp = new THREE.Vector3();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const BOSS_SKIN = { id: 'boss', name: 'Big Bruno', gender: 'boy', skin: '#e9b48f', hair: '#141018', hairStyle: 'topknot', top: '#e9b48f', bottom: '#2a1740', dress: false, shoes: '#e9b48f', acc: ['mawashi', 'headband'], accColor: '#ff3355' };

export class Game {
  constructor(canvas, ui) {
    this.canvas = canvas;
    this.ui = ui;
    this.state = 'boot';
    this.paused = false;
    this.timeScale = 1;
    this.slowmo = 0;
    this.shake = 0;
    this.fpsSamples = [];
    this.keys = {};
    this.drag = null;
    this.level = 1;
  }

  // ------------------------------------------------------------------ setup
  init() {
    const q = Save.data.settings.quality;
    this.quality = this.qualityFor(q);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: this.quality.aa && !this.quality.post, powerPreference: 'high-performance', alpha: false });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.post = new Post(this.renderer, { samples: this.quality.aa ? 4 : 0 });
    this.post.enabled = this.quality.post;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setPixelRatio(this.quality.dpr);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.1, 700);
    this.camera.position.set(0, 3, 7);
    this.camLook = new THREE.Vector3(0, 1.2, 0);
    this.camPos = new THREE.Vector3(0, 3, 7);
    buildModels();
    this.world = new World(this.scene, this.quality, this.renderer);
    this.fx = new FX(this.scene);
    this.player = new Character(this.skinDef(Save.data.skin), { shadows: this.quality.shadows });
    this.scene.add(this.player.root);
    this.player.onStep = (f) => this.onStep(f);
    // hoverboard under feet
    this.boardMesh = new THREE.Mesh(MODELS.board, toon('#ffffff', { vertexColors: true, rim: 0.4 }));
    this.boardMesh.visible = false;
    this.boardMesh.scale.setScalar(1.1);
    this.boardMesh.position.y = 0.2;
    this.player.root.add(this.boardMesh);
    // blob shadow (cheap, always on, sells the jump)
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(0.6, 24), new THREE.MeshBasicMaterial({ color: '#2a1740', transparent: true, opacity: 0.22, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2;
    this.blob.position.y = 0.02;
    this.scene.add(this.blob);
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.bindInput();
    this.last = performance.now();
    const loop = (t) => {
      requestAnimationFrame(loop);
      this.frame(t);
    };
    requestAnimationFrame(loop);
  }

  qualityFor(q) {
    const dpr = window.devicePixelRatio || 1;
    if (q === 'low') return { name: 'low', dpr: 1, aa: false, shadows: false, shadowSize: 512, post: false };
    if (q === 'high') return { name: 'high', dpr: Math.min(dpr, 2), aa: true, shadows: true, shadowSize: 2048, post: true };
    return { name: 'auto', dpr: Math.min(dpr, 1.5), aa: true, shadows: true, shadowSize: 1024, post: true };
  }

  setQuality(q) {
    Save.data.settings.quality = q;
    Save.save();
    this.quality = this.qualityFor(q);
    this.renderer.setPixelRatio(this.quality.dpr);
    this.post.enabled = this.quality.post;
    this.applyShadows(this.quality.shadows);
    this.resize();
  }

  applyShadows(on) {
    this.quality.shadows = on;
    this.world.sun.castShadow = on;
    this.renderer.shadowMap.enabled = on;
    this.scene.traverse((o) => {
      if (o.material) o.material.needsUpdate = true;
    });
  }

  skinDef(id) {
    return lookFor(id, Save.data.hat, Save.data.dye);
  }

  // id: skin id; hat/dye default to the equipped ones (pass to preview)
  setSkin(id, hat = Save.data.hat, dye = Save.data.dye) {
    const w = this.player.weight;
    this.player.setSkin(lookFor(id, hat, dye));
    this.player.setWeight(w, true);
    this.player.root.add(this.boardMesh);
    this.player.setMode('wave');
    this.waveT = 1.2;
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.post.setSize(w, h, this.renderer.getPixelRatio());
    this.camera.aspect = w / h;
    // keep the track readable in portrait: widen vertical FOV so ~horizontal FOV stays similar
    const baseV = 58;
    if (this.camera.aspect < 1.2) {
      const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(baseV) / 2) * 1.2);
      this.camera.fov = clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hfov / 2) / this.camera.aspect)), baseV, 78);
    } else this.camera.fov = baseV;
    this.baseFov = this.camera.fov;
    this.camera.updateProjectionMatrix();
  }

  // ------------------------------------------------------------------ input
  bindInput() {
    const c = this.canvas;
    c.addEventListener('pointerdown', (e) => {
      Audio.unlock();
      if (this.paused) return;
      if (this.state === 'home') {
        this.ui.requestStart();
        this.drag = { x: e.clientX, tx: 0, id: e.pointerId };
        return;
      }
      if (this.state === 'run') this.drag = { x: e.clientX, tx: this.P.tx, id: e.pointerId };
      if (this.state === 'finish' && this.fin && this.fin.type === 'boss') this.bossTap();
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.drag || this.state !== 'run' || this.paused) return;
      const k = CONFIG.TRACK_W / (Math.min(window.innerWidth, 1100) * 0.5);
      this.P.tx = clamp(this.drag.tx + (e.clientX - this.drag.x) * k, -HALF, HALF);
    });
    const up = () => (this.drag = null);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('keydown', (e) => {
      // prevent page scroll with arrows/space (CrazyGames common fix)
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Space'].includes(e.key) || e.code === 'Space') e.preventDefault();
      Audio.unlock();
      this.keys[e.code] = true;
      if (e.repeat) return;
      if (e.code === 'KeyP') {
        if (this.state === 'run' || this.state === 'finish') this.ui.togglePause();
        return;
      }
      if (this.ui.modalOpen()) return;
      if (this.paused) return;
      const go = e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp' || e.code === 'KeyW';
      const steer = ['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD'].includes(e.code);
      if (this.state === 'home' && (go || steer)) this.ui.requestStart();
      else if (this.state === 'finish' && this.fin && this.fin.type === 'boss' && (go || steer)) this.bossTap();
    });
    window.addEventListener('keyup', (e) => (this.keys[e.code] = false));
    window.addEventListener('blur', () => (this.keys = {}));
  }

  // ------------------------------------------------------------------ level lifecycle
  loadLevel(level) {
    this.level = level;
    if (this.view) this.view.dispose();
    if (this.boss) {
      this.scene.remove(this.boss.root);
      this.boss.dispose();
      this.boss = null;
    }
    this.spec = generateLevel(level);
    this.player.setExpr('smile', 0);
    this.world.setTheme(this.spec.theme);
    const path = this.spec.path;
    this.world.pathX = (z) => pathAt(path, -z).x;
    this.world.onSplash = (p) => this.fx.splash(p, 12);
    this.view = new LevelView(this.scene, this.spec, this.quality);
    const up = Save.data.upgrades;
    this.P = {
      d: 0,
      x: 0,
      tx: 0,
      w: CONFIG.W_START,
      y: 0,
      vy: 0,
      air: false,
      stun: 0,
      inv: 0,
      board: 0,
      magnet: 0,
      fever: 0,
      combo: 0,
      comboT: 0,
      coins: 0,
      junk: 0,
      veg: 0,
      walls: 0,
      gates: 0,
      gateIdx: 0,
      itemIdx: 0,
      coinIdx: 0,
      speedMul: 1,
      snackK: 1 + up.snack * 0.08,
      vegK: 1 + up.veggie * 0.08,
      padTick: 0,
      ramp: null,
      keys: 0,
    };
    this.player.setWeight(this.P.w, true);
    this.player.root.position.set(0, 0, 0);
    this.player.root.rotation.set(0, 0, 0);
    this.player.root.scale.setScalar(1);
    this.player.setMode('idle');
    this.boardMesh.visible = false;
    this.fin = null;
    this.state = 'home';
    this.timeScale = 1;
    this.slowmo = 0;
    this.homeT = 0;
    this.snapCam = true;
    if (this.spec.goal.type === 'boss') this.spawnBoss();
    Audio.music('menu');
    Audio.setFever(false);
    this.ui.onLevelLoaded(this.spec);
    this.emitHud(true);
  }

  spawnBoss() {
    const b = new Character(BOSS_SKIN, { shadows: this.quality.shadows });
    b.setWeight(Math.min(300, this.spec.goal.target + 70), true);
    b.root.scale.setScalar(1.3);
    const d = this.spec.length + 16;
    b.root.position.set(0, 0, -d - 1.8);
    b.setMode('idle');
    this.scene.add(b.root);
    this.boss = b;
  }

  startRun() {
    if (this.state !== 'home') return;
    this.state = 'run';
    this.player.setMode('run');
    this.turnT = 0;
    Audio.music('run');
    Audio.play('whoosh');
    SDK.gameplayStart();
    SDK.setContext({ level: this.level, goal: this.spec.goal.type, skin: Save.data.skin });
    this.runStart = performance.now();
    this.fpsSamples = [];
  }

  pause(silent = false) {
    if (this.paused) return;
    this.paused = true;
    this.drag = null;
    this.keys = {};
    // silent: tab hidden / focus lost - CrazyGames handles that itself, so no gameplayStop
    if (!silent && (this.state === 'run' || this.state === 'finish')) SDK.gameplayStop();
  }
  resume() {
    if (!this.paused) return;
    this.paused = false;
    this.last = performance.now();
    if (this.state === 'run' || this.state === 'finish') SDK.gameplayStart();
  }

  // ------------------------------------------------------------------ helpers
  helps(oldW, newW) {
    const g = this.spec.goal;
    if (g.type === 'squeeze') return newW < oldW - 0.01 ? 1 : newW > oldW + 0.01 ? -1 : 0;
    if (g.type === 'scale') {
      const a = Math.abs(oldW - g.target);
      const b = Math.abs(newW - g.target);
      return b < a - 0.01 ? 1 : b > a + 0.01 ? -1 : 0;
    }
    return newW > oldW + 0.01 ? 1 : newW < oldW - 0.01 ? -1 : 0;
  }

  // track space (x lateral, d along, y above deck) -> world
  tw(x, d, y = 0, out = new THREE.Vector3()) {
    return toWorld(this.spec && this.spec.path, x, d, y, out);
  }
  // straight-space vector (x, y, -d) -> world
  sw(v) {
    return this.tw(v.x, -v.z, v.y);
  }

  headPos(out = new THREE.Vector3()) {
    const r = this.player.root.position;
    return out.set(r.x, r.y + 2.3 + fatOf(this.P.w) * 0.2, r.z);
  }

  setWeight(nw, { text = true, cls = null, big = false } = {}) {
    const P = this.P;
    const old = P.w;
    nw = clamp(nw, CONFIG.W_MIN, CONFIG.W_MAX);
    P.w = nw;
    this.player.setWeight(nw);
    const delta = Math.round(nw - old);
    if (text && delta !== 0) {
      const h = this.helps(old, nw);
      this.ui.float(`${delta > 0 ? '+' : ''}${delta}`, this.headPos(), cls || (h > 0 ? 'good' : h < 0 ? 'bad' : 'neutral'), big);
    }
    return nw - old;
  }

  addCombo() {
    const P = this.P;
    P.combo = P.comboT > 0 ? P.combo + 1 : 1;
    P.comboT = 1.6;
    if (P.combo % 10 === 0) {
      this.ui.banner(`COMBO x${P.combo}!`, 'combo');
      Audio.play('power');
    }
    if (P.combo === 20 && this.level >= 6 && P.fever <= 0) this.startFever();
  }

  startFever() {
    this.P.fever = 6;
    Audio.play('fever');
    Audio.setFever(true);
    this.ui.setFever(true);
    this.ui.banner('SNACK FEVER!', 'fever');
    this.shake = 0.3;
  }

  hitObstacle(pos) {
    const P = this.P;
    if (P.inv > 0 || P.board > 0 || P.fever > 0) return false;
    P.stun = 0.75;
    P.inv = 1.4;
    P.combo = 0;
    P.comboT = 0;
    this.player.setMode('stumble');
    Audio.play('bonk');
    Audio.vibrate(80);
    this.shake = 0.5;
    this.pulse('#ff5a7a', 0.4);
    const lost = Math.min(P.coins, 5);
    P.coins -= lost;
    if (lost > 0) {
      this.ui.float(`-${lost}`, this.headPos(), 'coinloss');
      for (let i = 0; i < lost * 2; i++) this.fx.cubes.spawn({ x: this.player.root.position.x, y: this.player.root.position.y + 1.4, z: this.player.root.position.z, vx: (Math.random() - 0.5) * 8, vy: 6 + Math.random() * 4, vz: (Math.random() - 0.2) * 6, s: 0.22, flat: 0.25, color: '#ffc93c', life: 1.2 });
    }
    this.fx.sparkle(pos ? this.sw(pos) : this.headPos(), 6, '#ffffff');
    return true;
  }

  // ------------------------------------------------------------------ main loop
  frame(now) {
    if (this.manual) return; // capture tooling steps the game itself
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (!isFinite(dt) || dt < 0) dt = 0;
    dt = Math.min(dt, 1 / 20);
    if (this.coverMode) {
      this.coverMode.update(dt);
      this.renderFrame();
      return;
    }
    if (this.state === 'run' && !this.paused && this.quality.name === 'auto') this.autoQuality(dt);
    if (!this.paused && this.state !== 'boot') {
      // slow-mo / hit-stop
      if (this.slowmo > 0) {
        this.slowmo -= dt;
        this.timeScale = 0.22;
      } else this.timeScale = lerp(this.timeScale, 1, Math.min(1, dt * 8));
      const gdt = dt * this.timeScale;
      // fixed-ish substeps keep physics identical on 60/144/240 Hz screens
      const steps = Math.max(1, Math.ceil(gdt / (1 / 120)));
      const sdt = gdt / steps;
      for (let i = 0; i < steps; i++) this.update(sdt);
      this.updateVisual(gdt, dt);
    }
    this.renderFrame();
  }

  renderFrame() {
    this.post.render(this.scene, this.camera);
  }

  // heavy runners kick up dust and shake the camera a little on every footfall
  onStep(f) {
    const P = this.P;
    if (!P || this.state !== 'run' || P.board > 0 || P.y > 0.05 || f < 0.5) return;
    const r = this.player.root.position;
    _fp.set(r.x, r.y + 0.08, r.z + 0.2);
    this.fx.puff(_fp, f > 1 ? 4 : 2, '#ffffff', 0.16 + 0.2 * f, 0.5);
    if (f > 1) this.shake = Math.max(this.shake, 0.1 + (f - 1) * 0.15);
  }

  // short full-screen colour pulse (tint toward colour; white also flashes)
  pulse(color, strength = 0.35) {
    this.pulseC = this.pulseC || new THREE.Color();
    this.pulseC.set(color);
    this.pulseT = 1;
    this.pulseW = color === '#ffffff' || color === '#fff4d6' ? strength * 0.5 : 0;
    this.pulseK = strength;
  }

  autoQuality(dt) {
    if (this.qualityLocked) return;
    this.fpsSamples.push(dt);
    if (this.fpsSamples.length >= 150) {
      const avg = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
      this.fpsSamples = [];
      const fps = 1 / avg;
      if (fps < 42 && this.quality.dpr > 1) {
        this.quality.dpr = 1;
        this.renderer.setPixelRatio(1);
        this.resize();
      } else if (fps < 40 && this.post.enabled) {
        this.post.enabled = false;
      } else if (fps < 38 && this.quality.shadows) {
        this.applyShadows(false);
        this.qualityLocked = true;
      } else if (fps >= 42) this.qualityLocked = true;
    }
  }

  update(dt) {
    const P = this.P;
    if (!P) return;
    if (this.state === 'run') this.updateRun(dt);
    else if (this.state === 'finish') this.updateFinish(dt);
  }

  updateRun(dt) {
    const P = this.P;
    const S = this.spec;
    // timers
    P.stun = Math.max(0, P.stun - dt);
    P.inv = Math.max(0, P.inv - dt);
    P.comboT = Math.max(0, P.comboT - dt);
    if (P.board > 0) {
      P.board -= dt;
      if (P.board <= 0) {
        this.boardMesh.visible = false;
        Audio.play('land');
        this.fx.puff(this.player.root.position, 8);
      }
    }
    P.magnet = Math.max(0, P.magnet - dt);
    if (P.fever > 0) {
      P.fever -= dt;
      if (P.fever <= 0) {
        Audio.setFever(false);
        this.ui.setFever(false);
      }
    }
    // steering
    const kb = (this.keys.ArrowRight || this.keys.KeyD ? 1 : 0) - (this.keys.ArrowLeft || this.keys.KeyA ? 1 : 0);
    if (kb) P.tx = clamp(P.tx + kb * 10 * dt, -HALF, HALF);
    const halfW = bodyWidth(P.w) / 2;
    const lim = Math.max(0, HALF - halfW * 0.85);
    P.tx = clamp(P.tx, -HALF, HALF);
    const targetX = clamp(P.tx, -lim, lim);
    const oldX = P.x;
    P.x += (targetX - P.x) * Math.min(1, dt * 13);
    this.steerVel = (P.x - oldX) / Math.max(dt, 1e-4);
    // speed
    let sp = S.speed * (P.stun > 0 ? 0.35 : 1) * (P.board > 0 ? 1.35 : 1) * (P.fever > 0 ? 1.2 : 1) * (1 - fatOf(P.w) * 0.12);
    P.speedMul = lerp(P.speedMul, sp / S.speed, Math.min(1, dt * 4));
    const prevD = P.d;
    P.d += S.speed * P.speedMul * dt;

    // ramps / air
    if (P.air) {
      P.vy -= 26 * dt;
      P.y += P.vy * dt;
      if (P.y <= 0) {
        P.y = 0;
        P.air = false;
        P.vy = 0;
        Audio.play('land');
        this.fx.puff(this.player.root.position, 10);
        this.player.jig.v -= 4;
        this.shake = Math.max(this.shake, 0.15 + fatOf(P.w) * 0.3);
        this.player.setMode(P.board > 0 ? 'hover' : 'run');
      }
    } else {
      P.y = 0;
      for (const r of S.ramps) {
        if (r.used) continue;
        if (P.d >= r.d && P.d <= r.d + 4.2 && Math.abs(P.x - r.x) < 1.4) {
          P.y = ((P.d - r.d) / 4.2) * 1.35;
          P.onRamp = r;
        }
      }
      if (P.onRamp && (P.d > P.onRamp.d + 4.2 || Math.abs(P.x - P.onRamp.x) >= 1.4)) {
        const r = P.onRamp;
        P.onRamp = null;
        if (P.d > r.d + 4.2) {
          r.used = true;
          P.air = true;
          P.vy = 13.5 * (1.25 - 0.55 * fatOf(P.w));
          this.player.setMode('air');
          Audio.play('jump');
          this.ui.float('WHEEE!', this.headPos(), 'neutral');
        }
      }
    }

    // ---------------- pickups (food)
    const items = S.items;
    while (P.itemIdx < items.length && items[P.itemIdx].d < P.d - 3) P.itemIdx++;
    const reach = halfW + 0.45;
    const pull = P.fever > 0;
    for (let i = P.itemIdx; i < items.length; i++) {
      const it = items[i];
      if (it.d > P.d + (pull ? 6 : 1.2)) break;
      if (!it.alive) continue;
      const dz = Math.abs(it.d - P.d);
      const dx = Math.abs(it.x - P.x);
      const dy = Math.abs(it.y + 0.4 - (P.y + 0.9));
      if ((dz < 0.9 && dx < reach && dy < 1.6) || (pull && dz < 6 && dx < 4 && it.junk === (this.spec.goal.type !== 'squeeze'))) this.eat(it);
    }
    // ---------------- coins
    const coins = S.coins;
    while (P.coinIdx < coins.length && coins[P.coinIdx].d < P.d - 3) P.coinIdx++;
    const magnet = P.magnet > 0 || P.board > 0 || P.fever > 0;
    for (let i = P.coinIdx; i < coins.length; i++) {
      const c = coins[i];
      if (c.d > P.d + (magnet ? 9 : 1.2)) break;
      if (!c.alive) continue;
      const dz = Math.abs(c.d - P.d);
      const dx = Math.abs(c.x - P.x);
      const dy = Math.abs(c.y - (P.y + 1.0));
      if ((dz < 0.9 && dx < reach + 0.1 && dy < 1.5) || (magnet && dz < 9 && dx < 5 && c.y < 3.5 + P.y)) this.grabCoin(c);
    }
    // ---------------- gates
    while (P.gateIdx < S.gates.length && S.gates[P.gateIdx].d < prevD - 1) P.gateIdx++;
    const g = S.gates[P.gateIdx];
    if (g && !g.used && prevD < g.d && P.d >= g.d) this.passGate(g);
    // ---------------- walls
    for (const w of S.walls) {
      if (w.hit || P.d < w.d - 0.7 || P.d > w.d + 0.6) continue;
      const overlap = P.x + halfW * 0.7 > w.x0 && P.x - halfW * 0.7 < w.x1;
      if (!overlap) continue;
      w.hit = true;
      if (P.w >= w.req || P.board > 0 || P.fever > 0) {
        this.view.breakWall(w.view, P.x, 1);
        w.sign.visible = false;
        P.walls++;
        Audio.play('smash');
        Audio.vibrate(40);
        this.shake = 0.55;
        this.slowmo = 0.07;
        this.pulse('#fff4d6', 0.25);
        this.fx.crumbs(this.tw(P.x, w.d, 1.2), ['#ffb3d1', '#ff8fc0', '#ffffff'], 18, 1.4);
        this.fx.puff(this.tw(P.x, w.d, 0.5), 8);
        this.ui.banner('SMASH!', 'smash');
        P.coins += 3;
        this.ui.float('+3', this.headPos(), 'coin');
        this.player.setMode('smash');
        this.smashPose = 0.35;
      } else {
        this.hitObstacle(new THREE.Vector3(P.x, 1.5, -w.d));
        P.d = w.d - 1.6;
        P.tx = w.x0 > -HALF + 0.1 ? -HALF + 1.2 : HALF - 1.2;
        this.ui.float(`NEED ${w.req}!`, this.headPos(), 'bad', true);
        w.hit = false;
        w.cool = 1;
      }
    }
    // ---------------- balls
    for (const b of S.balls) {
      if (Math.abs(b.d - P.d) > 1.6) {
        b.hit = false;
        continue;
      }
      if (b.hit) continue;
      const dx = b.pos.x - P.x;
      const dy = b.pos.y - (P.y + 1.0);
      if (Math.sqrt(dx * dx + dy * dy) < 1.0 + halfW * 0.75) {
        b.hit = true;
        if (!this.hitObstacle(b.pos)) {
          this.fx.sparkle(this.sw(b.pos), 8, '#ffffff');
          Audio.play('pop');
        }
      }
    }
    // ---------------- hammers
    for (const h of S.hammers) {
      if (Math.abs(h.d - P.d) > 1.3) {
        h.hit = false;
        continue;
      }
      if (h.hit) continue;
      const dx = h.headPos.x - P.x;
      const dy = h.headPos.y - (P.y + 1.1);
      if (Math.abs(dx) < 0.75 + halfW * 0.7 && Math.abs(dy) < 1.3) {
        h.hit = true;
        if (this.hitObstacle(h.headPos)) P.tx = clamp(P.x + Math.sign(dx || 1) * -2.5, -HALF, HALF);
      }
    }
    // ---------------- gaps
    for (const gp of S.gaps) {
      if (gp.done || P.d < gp.d - 0.5) continue;
      gp.done = true;
      const off = Math.abs(P.x - gp.x);
      if (off > gp.w / 2 + 0.9) {
        this.hitObstacle(new THREE.Vector3(P.x, 1.2, -gp.d));
      }
      P.x = gp.x;
      P.tx = gp.x;
      if (bodyWidth(P.w) > gp.w) {
        // squeeze the snacks out
        let lo = CONFIG.W_MIN;
        let hi = P.w;
        for (let k = 0; k < 20; k++) {
          const mid = (lo + hi) / 2;
          if (bodyWidth(mid) <= gp.w - 0.04) lo = mid;
          else hi = mid;
        }
        this.setWeight(lo, { big: true });
        this.ui.banner('SQUEEZE!', 'squeeze');
        Audio.play('squeeze');
        for (let k = 0; k < 10; k++) this.fx.sweat(this.headPos());
        this.player.gulp = 1;
      } else {
        this.ui.float('PERFECT FIT', this.headPos(), 'good');
        Audio.play('whoosh');
      }
    }
    // ---------------- pads
    let onPad = null;
    for (const pd of S.pads) if (P.d >= pd.d && P.d <= pd.d + pd.len && P.x >= pd.x0 - 0.2 && P.x <= pd.x1 + 0.2 && !P.air) onPad = pd;
    if (onPad) {
      const rate = onPad.kind === 'gym' ? -26 * P.vegK : 26 * P.snackK;
      this.setWeight(P.w + rate * dt, { text: false });
      P.padTick += dt;
      if (P.padTick > 0.22) {
        P.padTick = 0;
        const hp = this.headPos();
        if (onPad.kind === 'gym') {
          this.fx.sweat(hp);
          Audio.play('sweat');
        } else {
          this.fx.crumbs(hp, FOOD_COLORS.burger, 2, 0.4);
          Audio.play('eatJunk', Math.random() * 3);
        }
        this.ui.float(onPad.kind === 'gym' ? '-' + Math.round(26 * 0.22 * P.vegK) : '+' + Math.round(26 * 0.22 * P.snackK), hp, this.helps(0, rate) > 0 ? 'good' : 'bad');
      }
    }
    // ---------------- keys
    for (const k of S.keys) {
      if (k.taken || Math.abs(k.d - P.d) > 1.1 || Math.abs(k.x - P.x) > halfW + 1.0) continue;
      k.taken = true;
      k.group.visible = false;
      P.keys++;
      Audio.play('power');
      Audio.vibrate(30);
      this.fx.sparkle(this.tw(k.x, k.d, 1.3), 18, '#ffd23f', 0.22);
      this.ui.keyPickup(Math.min(3, Save.data.keys + P.keys));
    }
    // ---------------- power-ups
    for (const pw of S.powers) {
      if (pw.taken || Math.abs(pw.d - P.d) > 1.0 || Math.abs(pw.x - P.x) > halfW + 0.9) continue;
      pw.taken = true;
      pw.group.visible = false;
      Audio.play('power');
      this.fx.sparkle(this.tw(pw.x, pw.d, 1.2), 14, '#ffffff', 0.2);
      if (pw.kind === 'board') {
        P.board = 6;
        this.boardMesh.visible = true;
        this.player.setMode('hover');
        this.ui.banner('HOVERBOARD!', 'power');
      } else {
        P.magnet = 8;
        this.ui.banner('COIN MAGNET!', 'power');
      }
    }
    // recover mode
    if (this.player.mode === 'stumble' && P.stun <= 0) this.player.setMode(P.board > 0 ? 'hover' : 'run');
    if (this.player.mode === 'smash') {
      this.smashPose -= dt;
      if (this.smashPose <= 0) this.player.setMode('run');
    }
    if (P.board > 0 && !P.air && this.player.mode === 'run') this.player.setMode('hover');
    if (P.board <= 0 && this.player.mode === 'hover') this.player.setMode('run');

    // ---------------- first-level coaching
    if (!P.coached && P.d > 13 && this.level <= 3) {
      P.coached = true;
      const msg = { smash: 'EAT JUNK FOOD TO GROW!', squeeze: 'EAT VEGGIES TO SLIM DOWN!', scale: `GREEN GATES HELP - HIT ${S.goal.target}!` }[S.goal.type];
      if (msg) this.ui.banner(msg, 'goal');
    }

    // ---------------- finish
    if (P.d >= S.length) this.enterFinish();
  }

  eat(it) {
    const P = this.P;
    it.alive = false;
    it.anim = 0.18;
    const hp = this.headPos();
    it.tx = hp.x;
    it.ty = hp.y - 0.6;
    it.tz = hp.z;
    const delta = it.junk ? 4 * P.snackK : -4 * P.vegK;
    const old = P.w;
    this.setWeight(P.w + delta, { text: false });
    const h = this.helps(old, P.w);
    this.ui.float(`${delta > 0 ? '+' : ''}${Math.round(delta)}`, hp, h > 0 ? 'good' : h < 0 ? 'bad' : 'neutral');
    if (it.junk) P.junk++;
    else P.veg++;
    this.player.eat(it.junk ? 'junk' : 'veg');
    if (h < 0 && Math.random() < 0.5) this.player.setExpr('crunch', 0.4);
    this.addCombo();
    Audio.play(it.junk ? 'eatJunk' : 'eatVeg', Math.min(P.combo, 12) * 0.5);
    this.fx.crumbs(this.tw(it.x, it.d, 1.2 + it.y), FOOD_COLORS[it.k], 6, 0.8);
    if (P.combo > 0 && P.combo % 25 === 0 && it.junk) Audio.play('burp', 0, 0.25);
  }

  grabCoin(c) {
    const P = this.P;
    c.alive = false;
    c.anim = 0.2;
    const hp = this.headPos();
    c.tx = hp.x;
    c.ty = hp.y - 1;
    c.tz = hp.z;
    const v = P.fever > 0 ? 2 : 1;
    P.coins += v;
    this.addCombo();
    Audio.play('coin', Math.min(P.combo, 14));
    this.fx.sparkle(this.tw(c.x, c.d, c.y), 2, '#ffd23f', 0.12);
    this.ui.hudCoins(P.coins);
  }

  passGate(g) {
    const P = this.P;
    g.used = true;
    P.gates++;
    let idx = g.panels.findIndex((p) => P.x >= p.x0 && P.x < p.x1);
    if (idx < 0) idx = P.x < 0 ? 0 : g.panels.length - 1;
    const panel = g.panels[idx];
    let opt = panel.opt;
    if (opt.op === '?') {
      opt = rollMystery();
      Audio.play('gateMystery');
      this.ui.banner(`? = ${opt.op}${opt.v}`, 'mystery');
    }
    const old = P.w;
    const nw = applyOp(P.w, opt);
    this.setWeight(nw, { big: true });
    const h = this.helps(old, P.w);
    Audio.play(h >= 0 ? 'gateGood' : 'gateBad');
    if (h > 0) Audio.vibrate(25);
    this.player.setExpr(h >= 0 ? 'joy' : 'shock', 0.9);
    this.pulse(h >= 0 ? '#7dffb6' : '#ff5a7a', h >= 0 ? 0.32 : 0.42);
    this.fovKick = h >= 0 ? 7 : -3;
    panel.panel.visible = false;
    panel.lab.visible = false;
    this.fx.confetti(this.tw(panel.cx, g.d, 1.4), 26, 3, 7);
    this.fx.puff(this.tw(panel.cx, g.d, 0.4), 6, '#ffffff');
    this.shake = Math.max(this.shake, 0.18);
    this.player.gulp = 1;
    g.panels.forEach((p, i) => {
      if (i !== idx) p.mat.opacity = 0.15;
    });
  }

  // ------------------------------------------------------------------ finish set-pieces
  enterFinish() {
    const P = this.P;
    this.state = 'finish';
    const type = this.spec.goal.type;
    this.fin = { type, t: 0, phase: 'go', mult: 1, idx: 0, done: false };
    P.fever = 0;
    P.board = 0;
    P.magnet = 0;
    this.boardMesh.visible = false;
    Audio.setFever(false);
    this.ui.setFever(false);
    this.fx.confetti(this.tw(0, this.spec.length, 4.5), 90, 9, 7);
    Audio.play('gateGood');
    this.pulse('#ffffff', 0.45);
    this.fovKick = 9;
    this.player.setExpr('joy', 1.2);
    this.ui.enterFinish(type);
    if (type === 'boss') {
      Audio.music('boss');
      this.fin.p = 0;
      this.fin.phase = 'walk';
    }
    if (this.player.mode !== 'run') this.player.setMode('run');
  }

  updateFinish(dt) {
    const P = this.P;
    const F = this.fin;
    const S = this.spec;
    F.t += dt;
    P.inv = 0;
    if (F.type === 'smash') {
      const walls = this.view.finish.walls;
      if (F.phase === 'go') {
        P.x += (0 - P.x) * Math.min(1, dt * 6);
        P.d += 12 * dt;
        this.player.speed01 = 1.2;
        const w = walls[F.idx];
        if (w && P.d >= w.d - 0.9) {
          if (P.w - w.cost >= CONFIG.W_MIN) {
            this.view.breakWall(w.view, 0, 1.2);
            w.sign.visible = false;
            this.setWeight(P.w - w.cost, { cls: 'neutral' });
            F.mult = w.mult;
            F.idx++;
            Audio.play('smash');
            Audio.play('multi', F.idx * 1.5);
            Audio.vibrate(50);
            this.shake = 0.7;
            this.slowmo = 0.12;
            this.pulse('#fff4d6', 0.3);
            this.fovKick = 5;
            this.ui.multStamp(`x${w.mult}`);
            this.fx.crumbs(new THREE.Vector3(0, 1.5, -w.d), ['#ffffff', '#ffd23f', '#ff8fc7'], 14, 1.6);
            this.player.setMode('smash');
            if (F.idx >= walls.length) {
              F.phase = 'end';
              F.t = 0;
              F.win = true;
              this.player.setMode('dance');
            }
          } else {
            F.phase = 'end';
            F.t = 0;
            P.d = w.d - 1.9;
            this.player.setMode('stumble');
            Audio.play('bonk');
            this.shake = 0.5;
            F.need = Math.ceil(w.cost + CONFIG.W_MIN - P.w);
            F.nextMult = w.mult;
          }
        } else if (this.player.mode === 'smash' && F.t > 0.2) this.player.setMode('run');
      } else if (F.phase === 'end') {
        if (F.t > 0.9 && this.player.mode !== 'dance') this.player.setMode('dance');
        if (F.t > 1.6) this.finishResult();
      }
    } else if (F.type === 'squeeze') {
      const doors = this.view.finish.doors;
      if (F.phase === 'go') {
        P.x += (0 - P.x) * Math.min(1, dt * 6);
        P.d += 10 * dt;
        const door = doors[F.idx];
        if (door && P.d >= door.d - 0.35) {
          if (bodyWidth(P.w) <= door.w) {
            door.wob = 1;
            F.mult = door.mult;
            F.idx++;
            Audio.play('squeeze');
            Audio.play('multi', F.idx * 1.5);
            this.ui.multStamp(`x${door.mult}`);
            this.fx.sparkle(new THREE.Vector3(0, 2, -door.d), 8, '#ffffff');
            this.player.gulp = 1;
            if (F.idx >= doors.length) {
              F.phase = 'end';
              F.t = 0;
              F.win = true;
              this.player.setMode('dance');
            }
          } else {
            F.phase = 'stuck';
            F.t = 0;
            P.d = door.d - 0.35 - bodyWidth(P.w) * 0.05;
            this.player.setMode('stuck');
            Audio.play('squeeze');
            door.wob = 1;
            F.door = door;
            F.nextMult = door.mult;
            // how much lighter would have passed
            let lo = CONFIG.W_MIN;
            let hi = P.w;
            for (let k = 0; k < 20; k++) {
              const mid = (lo + hi) / 2;
              if (bodyWidth(mid) <= door.w) lo = mid;
              else hi = mid;
            }
            F.need = Math.max(1, Math.ceil(P.w - lo));
          }
        }
      } else if (F.phase === 'stuck') {
        if (F.door) F.door.wob = Math.max(F.door.wob, 0.6);
        if (F.t % 0.3 < dt) Audio.play('squeeze');
        if (F.t > 1.7) {
          F.phase = 'end';
          F.t = 0;
          this.player.setMode('idle');
        }
      } else if (F.phase === 'end') {
        if (F.t > 0.2 && this.player.mode !== 'dance') this.player.setMode('dance');
        if (F.t > 1.4) this.finishResult();
      }
    } else if (F.type === 'scale') {
      const sd = this.view.finish.d;
      if (F.phase === 'go') {
        P.x += (0 - P.x) * Math.min(1, dt * 6);
        P.d += 9 * dt;
        if (P.d >= sd - 3.2) {
          F.phase = 'jump';
          F.t = 0;
          F.d0 = P.d;
          this.player.setMode('air');
          Audio.play('jump');
        }
      } else if (F.phase === 'jump') {
        const k = Math.min(1, F.t / 0.6);
        P.d = lerp(F.d0, sd, k);
        P.y = 0.62 + Math.sin(k * Math.PI) * 2.2 - (1 - k) * 0.62 * (1 - k);
        if (k >= 1) {
          P.y = 0.62;
          F.phase = 'weigh';
          F.t = 0;
          F.ang = this.view.finish.needleAngle;
          F.av = 0;
          Audio.play('land');
          this.shake = 0.3 + fatOf(P.w) * 0.4;
          this.fx.puff(new THREE.Vector3(0, 0.7, -sd), 12);
          this.player.setMode('idle');
          this.player.root.rotation.y = 0;
        }
      } else if (F.phase === 'weigh') {
        const target = this.view.weightToAngle(P.w);
        F.av += ((target - F.ang) * 60 - F.av * 4.5) * dt;
        F.ang += F.av * dt;
        this.view.finish.needle.rotation.z = F.ang;
        if (F.t % 0.08 < dt) Audio.play('tick', F.t * 4);
        this.ui.scaleReadout(Math.round(lerp(0, P.w, Math.min(1, F.t / 1.4))));
        if (F.t > 2.0) {
          const diff = Math.abs(P.w - S.goal.target);
          F.mult = diff <= 5 ? 5 : diff <= 15 ? 3 : diff <= 30 ? 2 : 1;
          F.rating = diff <= 5 ? 'PERFECT!' : diff <= 15 ? 'GREAT!' : diff <= 30 ? 'GOOD' : 'MISSED';
          F.diff = Math.round(P.w - S.goal.target);
          F.win = F.mult > 1;
          F.phase = 'end';
          F.t = 0;
          this.ui.multStamp(F.mult > 1 ? `${F.rating} x${F.mult}` : 'MISSED!');
          Audio.play(F.mult > 1 ? 'stamp' : 'lose');
          this.player.setMode(F.mult > 1 ? 'dance' : 'idle');
          if (F.mult >= 5) this.fx.confetti(new THREE.Vector3(0, 4, -sd), 90, 6, 12);
        }
      } else if (F.phase === 'end') {
        if (F.t > 1.6) this.finishResult();
      }
    } else if (F.type === 'boss') {
      this.updateBoss(dt);
    }
  }

  // ------------------------------------------------------------------ boss
  updateBoss(dt) {
    const P = this.P;
    const F = this.fin;
    const ad = this.view.finish.d;
    const B = this.boss;
    if (F.phase === 'walk') {
      P.x += (0 - P.x) * Math.min(1, dt * 6);
      P.d += 9 * dt;
      if (P.d >= ad - 1.2) {
        P.d = ad - 1.2;
        F.phase = 'ready';
        F.t = 0;
        this.player.setMode('sumo');
        B.setMode('sumo');
        this.ui.bossStart(P.w, this.spec.goal.target);
        Audio.play('stamp');
      }
    } else if (F.phase === 'ready') {
      if (F.t > 1.6) {
        F.phase = 'fight';
        F.t = 0;
      }
    } else if (F.phase === 'fight') {
      const bi = Math.floor(this.level / 5);
      F.p -= dt * (0.19 + bi * 0.006);
      this.player.push = Math.max(0, this.player.push - dt * 3);
      B.push = 0.6 + Math.sin(F.t * 9) * 0.2;
      if (F.p >= 1) {
        F.phase = 'win';
        F.t = 0;
        F.win = true;
        F.mult = 5;
        F.bv = new THREE.Vector3(0, 11, -15);
        B.setMode('fall');
        Audio.play('smash');
        Audio.play('win', 0, 0.2);
        this.shake = 0.8;
        this.slowmo = 0.25;
        this.ui.bossEnd(true);
      } else if (F.p <= -1) {
        F.phase = 'lose';
        F.t = 0;
        F.win = false;
        F.mult = 1;
        F.pv = new THREE.Vector3(9, 11, 3);
        this.player.setMode('fall');
        B.setMode('dance');
        Audio.play('bonk');
        this.shake = 0.6;
        this.ui.bossEnd(false);
      }
      this.ui.bossMeter(F.p);
    } else if (F.phase === 'win') {
      const r = B.root.position;
      F.bv.y -= 22 * dt;
      r.addScaledVector(F.bv, dt);
      if (r.y < -2.4 && !F.splashed) {
        F.splashed = true;
        this.fx.splash(r.clone().setY(-2.2), 50);
        Audio.play('splash');
      }
      if (F.t > 0.5 && this.player.mode !== 'dance') {
        this.player.setMode('dance');
        this.fx.confetti(new THREE.Vector3(0, 4, -ad), 100, 8, 12);
      }
      if (F.t > 2.4) this.finishResult();
    } else if (F.phase === 'lose') {
      F.pv.y -= 22 * dt;
      P.x += F.pv.x * dt;
      P.y += F.pv.y * dt;
      P.d -= F.pv.z * dt;
      if (P.y < -2.4 && !F.splashed) {
        F.splashed = true;
        this.fx.splash(new THREE.Vector3(P.x, -2.2, -P.d), 50);
        Audio.play('splash');
      }
      if (F.t > 2.2) this.finishResult();
    }
    // positions during sumo push
    if (F.phase === 'ready' || F.phase === 'fight') {
      const contact = ad - F.p * 4.2;
      const rp = 0.45 + bodyWidth(P.w) * 0.22;
      const rb = 0.5 + bodyWidth(Math.min(300, this.spec.goal.target + 70)) * 0.33;
      P.d = contact - rp;
      B.root.position.set(0, 0, -(contact + rb));
      B.root.rotation.y = 0;
    }
  }

  bossTap() {
    const F = this.fin;
    if (!F || F.phase !== 'fight') return;
    const ratio = clamp(this.P.w / this.spec.goal.target, 0.35, 2.6);
    F.p += 0.05 * Math.pow(ratio, 0.85);
    this.player.push = 1;
    this.player.jig.v -= 1.5;
    this.shake = Math.max(this.shake, 0.12);
    Audio.play('tap', Math.random() * 4);
    this.ui.bossTapFx();
    this.fx.puff(new THREE.Vector3((Math.random() - 0.5) * 1.5, 0.3, -this.P.d - 0.5), 2, '#ffffff', 0.25);
  }

  // ------------------------------------------------------------------ results
  finishResult() {
    if (this.state !== 'finish') return;
    const P = this.P;
    const F = this.fin;
    this.state = 'result';
    SDK.gameplayStop();
    SDK.clearContext();
    const base = P.coins + 25 + this.level * 4;
    const coinK = 1 + Save.data.upgrades.coin * 0.1;
    const type = F.type;
    let stars = 1;
    if (type === 'smash' || type === 'squeeze') stars = F.mult >= 8 ? 3 : F.mult >= 5 ? 2 : 1;
    else if (type === 'scale') stars = F.mult >= 5 ? 3 : F.mult >= 3 ? 2 : 1;
    else stars = F.win ? 3 : 0;
    const failed = type === 'boss' && !F.win;
    if (failed) this.player.setExpr('sad', 60);
    else if (stars >= 2) this.player.setExpr('joy', 60);
    const total = failed ? Math.round(P.coins * coinK) : Math.round(base * F.mult * coinK);
    const res = {
      level: this.level,
      type,
      win: !failed,
      mult: F.mult,
      base,
      coins: P.coins,
      total,
      stars,
      weight: Math.round(P.w),
      need: F.need,
      nextMult: F.nextMult,
      rating: F.rating,
      diff: F.diff,
      stats: { junk: P.junk, veg: P.veg, coins: P.coins, walls: P.walls, gates: P.gates },
      keys: P.keys,
    };
    this.lastResult = res;
    if (!failed) {
      this.player.setMode('dance');
      Audio.play('win');
      this.fx.confetti(new THREE.Vector3(this.player.root.position.x, 3, this.player.root.position.z - 1), 80, 6, 10);
    } else Audio.play('lose');
    Audio.music('menu');
    setTimeout(() => this.ui.showResult(res), failed ? 300 : 700);
  }

  // ------------------------------------------------------------------ visuals per frame
  updateVisual(dt, realDt) {
    const P = this.P;
    if (!P) return;
    const ch = this.player;
    const root = ch.root;
    const S = this.spec;
    if (this.state === 'home') {
      this.homeT += realDt;
      root.position.set(0, 0, 0);
      root.rotation.y = lerp(root.rotation.y, 0, Math.min(1, dt * 6));
      if (this.waveT > 0) {
        this.waveT -= realDt;
        if (this.waveT <= 0) ch.setMode('idle');
      }
    } else {
      // turn to run direction
      const F = this.fin;
      const faceCam = this.state === 'result' || (F && (F.phase === 'weigh' || ((F.phase === 'end' || F.phase === 'win') && ch.mode === 'dance')));
      const wantY = (faceCam ? 0 : Math.PI) + yawAt(S.path, P.d);
      root.rotation.y = lerp(root.rotation.y, wantY, Math.min(1, dt * 7));
      this.tw(P.x, P.d, P.y, root.position);
      ch.steer = clamp((this.steerVel || 0) / 12, -1, 1) * (this.state === 'run' ? 1 : 0);
      ch.speed01 = P.speedMul || 1;
    }
    ch.update(dt);
    if (this.boss) this.boss.update(dt);
    // blob shadow
    this.tw(P.x, P.d, 0.02, this.blob.position);
    this.blob.rotation.z = yawAt(S.path, P.d);
    const bs = bodyWidth(P.w) * 0.7 * (1 / (1 + Math.max(0, P.y) * 0.25));
    this.blob.scale.setScalar(bs);
    this.blob.visible = root.position.y > -0.5;
    this.view.update(dt, P.d);
    this.fx.update(dt);
    // gate colours: show which option helps your goal
    if (S.gates) {
      for (let i = P.gateIdx; i < S.gates.length; i++) {
        const g = S.gates[i];
        if (g.d > P.d + 90) break;
        if (g.used) continue;
        const cols = g.panels.map((p) => {
          if (p.opt.op === '?') return '#b14dff';
          const h = this.helps(P.w, applyOp(P.w, p.opt));
          return h > 0 ? '#2fd67a' : h < 0 ? '#ff4d6d' : '#ffd23f';
        });
        this.view.setGateColors(g, cols);
      }
    }
    // fever trail
    if (P.fever > 0 && Math.random() < 0.6) {
      const c = new THREE.Color().setHSL((performance.now() / 600) % 1, 0.9, 0.65);
      this.fx.stars.spawn({ x: root.position.x + (Math.random() - 0.5), y: root.position.y + 0.5 + Math.random() * 1.5, z: root.position.z + 0.6, vx: 0, vy: 1, vz: 4, s: 0.14, color: '#' + c.getHexString(), life: 0.6, g: 0, spin: 6 });
    }
    if ((P.board > 0 || P.fever > 0) && this.state === 'run' && Math.random() < 0.5) this.fx.speedLine(this.camera);
    this.updateCamera(dt, realDt);
    this.world.update(dt, this.camera, root.position.z, root.position.x, root.position.y);
    this.emitHud();
  }

  updateCamera(dt, realDt) {
    const P = this.P;
    const root = this.player.root;
    const f = fatOf(P.w);
    const cam = this.camera;
    const desired = new THREE.Vector3();
    const look = new THREE.Vector3();
    const portrait = cam.aspect < 1.2;
    let lerpK = 4;
    if (this.state === 'home') {
      const t = this.homeT;
      if (portrait) {
        desired.set(Math.sin(t * 0.25) * 0.4, 1.7 + f * 0.7, 4.9 + f * 1.6);
        look.set(0, 1.0 + f * 0.25, 0);
      } else {
        desired.set(Math.sin(t * 0.25) * 0.5, 1.55 + f * 0.6, 5.7 + f * 1.8);
        look.set(0, 0.42 + f * 0.2, 0);
      }
      lerpK = 3;
    } else if (this.state === 'run' || (this.state === 'finish' && this.fin.type !== 'boss' && this.fin.phase === 'go')) {
      const path = this.spec.path;
      const back = 6.3 + f * 2.6 - (portrait ? 1.2 : 0);
      this.tw(P.x * (portrait ? 0.22 : 0.55), P.d - back, 0, desired);
      desired.y = Math.max(desired.y, heightAt(path, P.d)) + P.y * 0.6 + 3.9 + f * 1.9 + (portrait ? 0.5 : 0);
      this.tw(P.x * 0.4, P.d + 6, 0, look);
      look.y = Math.max(look.y, heightAt(path, P.d) - 0.6) + 1.2 + P.y * 0.5;
      lerpK = 6;
      if (this.state === 'finish') {
        if (this.fin.type === 'squeeze') {
          desired.set(1.0, 5.6 + f * 1.5, root.position.z + 7 + f * 2);
          look.set(0, 1.0, root.position.z - 3);
        } else {
          desired.set(4.2 + f * 2, 3.8 + f, root.position.z + 6.8 + f * 2);
          look.set(0, 1.4, root.position.z - 2.5);
        }
        lerpK = 3;
      }
    } else if (this.fin && this.fin.type === 'scale') {
      const sd = this.view.finish.d;
      desired.set(5.5, 4.4, -sd + 9.5 + (portrait ? 4 : 0));
      look.set(0, 2.8, -sd - 1);
      lerpK = 2.5;
    } else if (this.fin && this.fin.type === 'boss') {
      const ad = this.view.finish.d;
      desired.set(9.5 + (portrait ? 3 : 0), 5.2, -ad + 5);
      look.set(0, 1.4, -ad);
      lerpK = 2.5;
    } else {
      // finish end / result: orbit in front of the runner
      const stuck = this.fin && (this.fin.phase === 'stuck' || (this.fin.type === 'squeeze' && !this.fin.win));
      desired.set(root.position.x + (stuck ? 1.2 : 2.6), (stuck ? 3.6 : 2.5) + f * 1.2, root.position.z + 5.4 + f * 1.8 + (portrait ? 2.5 : 0));
      look.set(root.position.x, 1.3 + f * 0.3, root.position.z - (stuck ? 1.5 : 0));
      lerpK = 2.6;
    }
    let k = 1 - Math.exp(-lerpK * realDt);
    if (this.snapCam) {
      k = 1;
      this.snapCam = false;
    }
    this.camPos.lerp(desired, k);
    this.camLook.lerp(look, k);
    cam.position.copy(this.camPos);
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - realDt * 2.2);
      const s = this.shake * this.shake * 0.6;
      cam.position.x += (Math.random() - 0.5) * s;
      cam.position.y += (Math.random() - 0.5) * s;
    }
    cam.lookAt(this.camLook);
    // gentle banking into steering + along the track's bends
    if (this.state === 'run') {
      const bank = clamp(-(P.tx - P.x) * 0.018, -0.05, 0.05) - (this._steerV || 0) * 0.0;
      this.camRoll = lerp(this.camRoll || 0, bank, Math.min(1, realDt * 4));
    } else this.camRoll = lerp(this.camRoll || 0, 0, Math.min(1, realDt * 4));
    cam.rotateZ(this.camRoll);
    this.fovKick = lerp(this.fovKick || 0, 0, Math.min(1, realDt * 3.5));
    const fovT = this.baseFov + (P.board > 0 || P.fever > 0 ? 8 : 0) + (this.state === 'run' ? (P.speedMul - 1) * 6 : 0) + this.fovKick;
    if (Math.abs(cam.fov - fovT) > 0.05) {
      cam.fov = lerp(cam.fov, fovT, Math.min(1, realDt * 6));
      cam.updateProjectionMatrix();
    }
    // colour pulses (gates, hits, finish)
    if (this.pulseT > 0) {
      this.pulseT = Math.max(0, this.pulseT - realDt * 2.4);
      const k = this.pulseT * this.pulseT;
      this.post.tint.setRGB(1, 1, 1).lerp(this.pulseC, k * this.pulseK);
      this.post.flash = this.pulseW * k;
    } else {
      this.post.tint.setRGB(1, 1, 1);
      this.post.flash = 0;
    }
  }

  emitHud(force) {
    const P = this.P;
    if (!P) return;
    const root = this.player.root;
    // project weight badge above the head
    const hp = this.headPos(this._hp || (this._hp = new THREE.Vector3()));
    hp.y += 0.35;
    const v = hp.clone().project(this.camera);
    const progress = clamp(P.d / this.spec.length, 0, 1);
    this.ui.hud({
      w: P.w,
      progress,
      coins: P.coins,
      combo: P.comboT > 0 ? P.combo : 0,
      sx: (v.x * 0.5 + 0.5) * window.innerWidth,
      sy: (-v.y * 0.5 + 0.5) * window.innerHeight,
      visible: v.z < 1 && root.position.y > -1.5,
      helps: this.helpsLabel(),
      state: this.state,
      force,
    });
  }

  helpsLabel() {
    const g = this.spec.goal;
    const w = this.P.w;
    if (g.type === 'scale') {
      const d = Math.abs(w - g.target);
      return d <= 5 ? 'good' : d <= 30 ? 'ok' : 'bad';
    }
    if (g.type === 'boss') return w >= g.target ? 'good' : w >= g.target * 0.75 ? 'ok' : 'bad';
    return 'neutral';
  }

  // deterministic fast-forward (automated QA / covers): simulate without rendering
  fastForward(sec, step = 1 / 60) {
    const n = Math.round(sec / step);
    for (let i = 0; i < n; i++) {
      if (this.slowmo > 0) this.slowmo -= step;
      this.update(step);
      this.updateVisual(step, step);
    }
  }

  // screen-space helper for UI float texts
  project(pos) {
    const v = pos.clone().project(this.camera);
    return { x: (v.x * 0.5 + 0.5) * window.innerWidth, y: (-v.y * 0.5 + 0.5) * window.innerHeight, ok: v.z < 1 };
  }
}
