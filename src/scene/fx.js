// Instanced particle systems: crumbs, confetti, puffs, sparkles, speed lines.
import * as THREE from 'three';
import { MODELS } from './models.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();
const _c = new THREE.Color();

class Pool {
  constructor(scene, geo, max, mat) {
    this.max = max;
    this.im = new THREE.InstancedMesh(geo, mat, max);
    this.im.frustumCulled = false;
    this.im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.p = [];
    for (let i = 0; i < max; i++) {
      this.p.push({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, s: 1, rx: 0, ry: 0, rz: 0, wx: 0, wy: 0, wz: 0, drag: 0, grow: 0, flat: 1 });
      this.im.setColorAt(i, _c.set('#ffffff'));
      _m.makeScale(0, 0, 0);
      this.im.setMatrixAt(i, _m);
    }
    this.next = 0;
    scene.add(this.im);
  }
  spawn(o) {
    const i = this.next;
    this.next = (this.next + 1) % this.max;
    const p = this.p[i];
    Object.assign(p, { life: o.life || 1, max: o.life || 1, x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g ?? 18, s: o.s || 0.1, rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6, wx: (Math.random() - 0.5) * (o.spin ?? 12), wy: (Math.random() - 0.5) * (o.spin ?? 12), wz: (Math.random() - 0.5) * (o.spin ?? 12), drag: o.drag || 0, grow: o.grow || 0, flat: o.flat || 1 });
    this.im.setColorAt(i, _c.set(o.color || '#ffffff'));
    this.im.instanceColor.needsUpdate = true;
  }
  update(dt) {
    let any = false;
    for (let i = 0; i < this.max; i++) {
      const p = this.p[i];
      if (p.life <= 0) continue;
      any = true;
      p.life -= dt;
      p.vy -= p.g * dt;
      const d = Math.max(0, 1 - p.drag * dt);
      p.vx *= d;
      p.vy *= d;
      p.vz *= d;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.y < 0.03 && p.g > 0) {
        p.y = 0.03;
        p.vy *= -0.3;
        p.vx *= 0.7;
        p.vz *= 0.7;
      }
      p.rx += p.wx * dt;
      p.ry += p.wy * dt;
      p.rz += p.wz * dt;
      const k = Math.max(0, p.life / p.max);
      const sc = p.life <= 0 ? 0 : p.s * (p.grow ? 1 + (1 - k) * p.grow : Math.min(1, k * 3));
      _e.set(p.rx, p.ry, p.rz);
      _q.setFromEuler(_e);
      _v.set(p.x, p.y, p.z);
      _s.set(sc, sc * p.flat, sc);
      _m.compose(_v, _q, _s);
      this.im.setMatrixAt(i, _m);
    }
    if (any) this.im.instanceMatrix.needsUpdate = true;
  }
}

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.cubes = new Pool(scene, MODELS.cube, 420, new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    this.puffs = new Pool(scene, MODELS.puff, 160, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }));
    this.stars = new Pool(scene, MODELS.star, 120, new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    // speed lines
    this.lines = new Pool(scene, new THREE.BoxGeometry(0.04, 0.04, 3.5), 40, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 }));
  }

  crumbs(pos, colors, n = 10, power = 1) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (2 + Math.random() * 4) * power;
      this.cubes.spawn({ x: pos.x, y: pos.y, z: pos.z, vx: Math.cos(a) * sp, vy: 3 + Math.random() * 5 * power, vz: Math.sin(a) * sp, s: 0.07 + Math.random() * 0.09, color: colors[i % colors.length], life: 0.6 + Math.random() * 0.4 });
    }
  }
  confetti(pos, n = 60, spread = 6, up = 12) {
    const cols = ['#ff5fa2', '#ffd23f', '#3ddc97', '#5ac8fa', '#b69cff', '#ff8c42', '#ffffff'];
    for (let i = 0; i < n; i++) {
      this.cubes.spawn({ x: pos.x + (Math.random() - 0.5) * spread, y: pos.y, z: pos.z + (Math.random() - 0.5) * spread * 0.5, vx: (Math.random() - 0.5) * 8, vy: up * (0.5 + Math.random() * 0.7), vz: (Math.random() - 0.5) * 8, s: 0.16 + Math.random() * 0.1, flat: 0.15, color: cols[i % cols.length], life: 1.8 + Math.random() * 1.2, g: 9, drag: 1.6, spin: 16 });
    }
  }
  puff(pos, n = 6, color = '#ffffff', size = 0.35, up = 1.5) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      this.puffs.spawn({ x: pos.x + Math.cos(a) * 0.3, y: pos.y + 0.1, z: pos.z + Math.sin(a) * 0.3, vx: Math.cos(a) * 2.2, vy: up * Math.random(), vz: Math.sin(a) * 2.2, g: 0, drag: 3, s: size * (0.6 + Math.random() * 0.6), grow: 1.2, color, life: 0.45 + Math.random() * 0.3, spin: 2 });
    }
  }
  sparkle(pos, n = 6, color = '#ffd23f', size = 0.16) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      this.stars.spawn({ x: pos.x, y: pos.y, z: pos.z, vx: Math.cos(a) * 3, vy: 2 + Math.random() * 4, vz: Math.sin(a) * 3, s: size * (0.6 + Math.random() * 0.8), color, life: 0.6 + Math.random() * 0.4, g: 6, drag: 2, spin: 8 });
    }
  }
  splash(pos, n = 40) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 5;
      this.puffs.spawn({ x: pos.x, y: pos.y, z: pos.z, vx: Math.cos(a) * sp, vy: 6 + Math.random() * 9, vz: Math.sin(a) * sp, s: 0.2 + Math.random() * 0.3, color: '#e8fbff', life: 1 + Math.random() * 0.5, g: 20, drag: 0.5, spin: 2 });
    }
  }
  sweat(pos, color = '#9fdcff') {
    this.puffs.spawn({ x: pos.x + (Math.random() - 0.5) * 0.6, y: pos.y, z: pos.z, vx: (Math.random() - 0.5) * 3, vy: 3 + Math.random() * 2, vz: (Math.random() - 0.5) * 1, s: 0.08, color, life: 0.5, g: 14, spin: 1 });
  }
  speedLine(cam) {
    const a = Math.random() * Math.PI * 2;
    const r = 3 + Math.random() * 3;
    this.lines.spawn({ x: cam.position.x + Math.cos(a) * r, y: cam.position.y + Math.sin(a) * r * 0.6, z: cam.position.z - 8 - Math.random() * 10, vz: 60, g: 0, s: 1, life: 0.35, spin: 0 });
  }
  update(dt) {
    this.cubes.update(dt);
    this.puffs.update(dt);
    this.stars.update(dt);
    // speed lines must not spin
    this.lines.p.forEach((p) => {
      p.rx = p.ry = p.rz = 0;
    });
    this.lines.update(dt);
  }
}
