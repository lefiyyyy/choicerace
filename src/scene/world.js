// ---------------------------------------------------------------------------
// Environment: gradient sky with sun + stars, toon ocean shader, clouds,
// themed scenery that recycles around the runner, lights & shadows.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { MODELS } from './models.js';
import { toon } from './materials.js';

const NOISE = `
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
  }`;

// sun offset from the focus point: from behind the camera, high and to the left,
// so everything the camera sees is lit and shadows fall forward/right
export const SUN_OFFSET = new THREE.Vector3(-7, 15, 9);

export class World {
  constructor(scene, quality, renderer = null) {
    this.scene = scene;
    this.quality = quality;
    this.renderer = renderer;
    this.pmrem = renderer ? new THREE.PMREMGenerator(renderer) : null;
    this.envRT = null;
    this.time = 0;
    this.group = new THREE.Group();
    scene.add(this.group);

    // --- lights ---
    this.hemi = new THREE.HemisphereLight('#ffffff', '#b9a6ff', 0.7);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff3df', 2.6);
    this.sun.position.copy(SUN_OFFSET);
    this.sun.castShadow = quality.shadows;
    this.sun.shadow.mapSize.set(quality.shadowSize, quality.shadowSize);
    const sc = this.sun.shadow.camera;
    sc.left = -13;
    sc.right = 13;
    sc.top = 16;
    sc.bottom = -16;
    sc.near = 1;
    sc.far = 60;
    this.sun.shadow.bias = -0.0012;
    this.sun.shadow.normalBias = 0.03;
    this.sun.shadow.radius = 3;
    this.sun.shadow.intensity = 0.78;
    scene.add(this.sun);
    scene.add(this.sun.target);

    // --- sky dome ---
    this.skyU = {
      uTop: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uSun: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0.45, 0.32, -1).normalize() },
      uNight: { value: 0 },
      uTime: { value: 0 },
    };
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(420, 32, 16),
      new THREE.ShaderMaterial({
        uniforms: this.skyU,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
        fragmentShader: `
          uniform vec3 uTop, uHorizon, uSun, uSunDir; uniform float uNight, uTime; varying vec3 vDir;
          ${NOISE}
          void main(){
            float y = vDir.y;
            vec3 col = mix(uHorizon, uTop, pow(clamp(y,0.0,1.0), 0.55));
            if (y < 0.0) col = uHorizon;
            float sd = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
            col += uSun * (smoothstep(0.9975, 0.999, sd) * 1.2 + pow(sd, 18.0) * 0.35 + pow(sd, 3.0) * 0.08);
            if (uNight > 0.5) {
              vec2 g = vec2(atan(vDir.z, vDir.x) * 60.0, y * 90.0);
              float h = hash(floor(g));
              float star = step(0.985, h) * smoothstep(0.0, 0.25, y) * (0.6 + 0.4 * sin(uTime * 2.0 + h * 40.0));
              vec2 f = fract(g) - 0.5;
              col += vec3(star) * smoothstep(0.35, 0.0, length(f));
            }
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`,
      })
    );
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    scene.add(this.sky);

    // --- ocean ---
    this.waterU = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color() },
      uDeep: { value: new THREE.Color() },
      uFoam: { value: new THREE.Color() },
      uFog: { value: new THREE.Color() },
      uFogNear: { value: 70 },
      uFogFar: { value: 260 },
    };
    const wg = new THREE.PlaneGeometry(900, 900, 1, 1);
    wg.rotateX(-Math.PI / 2);
    this.water = new THREE.Mesh(
      wg,
      new THREE.ShaderMaterial({
        uniforms: this.waterU,
        vertexShader: `varying vec3 vW; varying float vFog;
          void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vFog = -mv.z; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `
          uniform float uTime, uFogNear, uFogFar; uniform vec3 uColor, uDeep, uFoam, uFog; varying vec3 vW; varying float vFog;
          ${NOISE}
          void main(){
            vec2 p = vW.xz * 0.06;
            float n = noise(p + vec2(uTime*0.04, uTime*0.07)) * 0.65 + noise(p*2.7 - vec2(uTime*0.09, 0.0)) * 0.35;
            vec3 col = mix(uDeep, uColor, smoothstep(0.15, 0.85, n));
            // stylised wave crests
            float w = sin(vW.x * 0.35 + n * 6.0 + uTime * 1.2) * sin(vW.z * 0.3 + n * 5.0 - uTime * 0.9);
            float crest = smoothstep(0.86, 0.9, w);
            // caustic shimmer
            float c = noise(vW.xz * 0.35 + uTime * 0.6) * noise(vW.xz * 0.27 - uTime * 0.45);
            col = mix(col, uFoam, crest * 0.85 + smoothstep(0.38, 0.5, c) * 0.25);
            float fog = smoothstep(uFogNear, uFogFar, vFog);
            gl_FragColor = vec4(mix(col, uFog, fog), 1.0);
            #include <colorspace_fragment>
          }`,
      })
    );
    this.water.position.y = -2.4;
    this.water.receiveShadow = false;
    scene.add(this.water);

    // --- clouds ---
    const cm = toon('#ffffff', { vertexColors: true, rim: 0.2 });
    this.clouds = new THREE.InstancedMesh(MODELS.cloud, cm, 14);
    this.clouds.frustumCulled = false;
    this.cloudData = [];
    for (let i = 0; i < 14; i++) {
      this.cloudData.push({ x: (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 110), y: 18 + Math.random() * 40, z: -Math.random() * 400, s: 2 + Math.random() * 3.5, v: 0.5 + Math.random() });
    }
    scene.add(this.clouds);

    // --- scenery (several instanced prop types per world), sky balloons, sea life ---
    this.layers = [];
    this.pathX = () => 0; // track centre x at a world z (set per level)
    this.onSplash = null;
    this.dolphins = null;
    this.gulls = null;

    // --- snow ---
    this.snow = null;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3();
    this._s = new THREE.Vector3();
  }

  // image-based lighting: a soft gradient sky with a warm sun blob, prefiltered (PMREM)
  makeEnv(theme) {
    if (!this.pmrem) return;
    const s = new THREE.Scene();
    const sunDir = SUN_OFFSET.clone().normalize();
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(theme.skyTop) },
        uHor: { value: new THREE.Color(theme.skyHorizon) },
        uGround: { value: new THREE.Color(theme.pier).lerp(new THREE.Color(theme.water), 0.4) },
        uSun: { value: new THREE.Color(theme.sun).multiplyScalar(theme.night ? 2.5 : 5) },
        uDir: { value: sunDir },
      },
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uTop, uHor, uGround, uSun, uDir; varying vec3 vD;
        void main(){
          float y = vD.y;
          vec3 c = y > 0.0 ? mix(uHor, uTop, pow(y, 0.6)) : mix(uHor, uGround * 0.8, smoothstep(0.0, -0.35, y));
          float sd = max(dot(vD, uDir), 0.0);
          c += uSun * (pow(sd, 60.0) + pow(sd, 6.0) * 0.06);
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), mat));
    const rt = this.pmrem.fromScene(s, 0.03);
    mat.dispose();
    s.children[0].geometry.dispose();
    if (this.envRT) this.envRT.dispose();
    this.envRT = rt;
    this.scene.environment = rt.texture;
    this.scene.environmentIntensity = theme.night ? 0.7 : 0.62;
  }

  hideAll(mesh) {
    this._m.makeScale(0, 0, 0);
    for (let i = 0; i < mesh.count; i++) mesh.setMatrixAt(i, this._m);
    mesh.instanceMatrix.needsUpdate = true;
  }

  // dolphins arc out of the water beside the track; a small flock of gulls crosses the sky
  updateLife(dt, camera) {
    const D = this.dolphins;
    const m = this._m;
    const q = this._q;
    const v = this._v;
    const s = this._s;
    if (!D) return;
    if (D.on) {
      D.next -= dt;
      if (D.next < 0) {
        const f = D.list.find((x) => x.dur === undefined);
        if (f) {
          const z = camera.position.z - 26 - Math.random() * 40;
          const side = Math.random() < 0.5 ? -1 : 1;
          Object.assign(f, { t: 0, dur: 1.5 + Math.random() * 0.4, x: this.pathX(z) + side * (10 + Math.random() * 6), z, dir: Math.random() < 0.5 ? -1 : 1, h: 2.6 + Math.random() * 1.4, len: 7 + Math.random() * 3, splashed: 0 });
          if (this.onSplash) this.onSplash(new THREE.Vector3(f.x, -2.4, f.z - (f.dir * f.len) / 2));
          // sometimes a buddy jumps right behind
          const g2 = D.list.find((x) => x.dur === undefined && x !== f);
          if (g2 && Math.random() < 0.5) Object.assign(g2, { ...f, t: -0.35, x: f.x + side * 2, splashed: 0 });
        }
        D.next = 2.5 + Math.random() * 4;
      }
      D.list.forEach((f, i) => {
        if (f.t === -1 || f.dur === undefined) {
          m.makeScale(0, 0, 0);
          D.mesh.setMatrixAt(i, m);
          return;
        }
        f.t += dt;
        const k = f.t / f.dur;
        if (k < 0) {
          m.makeScale(0, 0, 0);
        } else if (k > 1) {
          if (this.onSplash && f.splashed < 2) this.onSplash(new THREE.Vector3(f.x, -2.4, f.z + (f.dir * f.len) / 2));
          f.splashed = 2;
          f.t = -1;
          f.dur = undefined;
          m.makeScale(0, 0, 0);
        } else {
          const y = -2.6 + Math.sin(k * Math.PI) * f.h;
          const dz = (k - 0.5) * f.len * f.dir;
          const pitch = Math.atan2(Math.cos(k * Math.PI) * Math.PI * f.h, f.len);
          v.set(f.x, y, f.z + dz);
          this._e = this._e || new THREE.Euler();
          q.setFromEuler(this._e.set(0, f.dir > 0 ? -Math.PI / 2 : Math.PI / 2, pitch, 'YZX'));
          m.compose(v, q, s.setScalar(0.9));
        }
        D.mesh.setMatrixAt(i, m);
      });
      D.mesh.instanceMatrix.needsUpdate = true;
    }
    const G = this.gulls;
    if (G.on) {
      if (G.t < 0) {
        G.next -= dt;
        if (G.next < 0) {
          const side = Math.random() < 0.5 ? -1 : 1;
          const z = camera.position.z - 40 - Math.random() * 40;
          G.t = 0;
          G.dur = 14;
          G.from = new THREE.Vector3(this.pathX(z) + side * 70, 11 + Math.random() * 7, z);
          G.vel = new THREE.Vector3(-side * 10, 0, -2 + Math.random() * 2);
        }
      } else {
        G.t += dt;
        if (G.t > G.dur) {
          G.t = -1;
          G.next = 8 + Math.random() * 8;
          this.hideAll(G.mesh);
        } else {
          const yaw = Math.atan2(-G.vel.z, G.vel.x);
          for (let i = 0; i < 7; i++) {
            const row = Math.ceil(i / 2);
            const sd = i % 2 ? 1 : -1;
            v.copy(G.from).addScaledVector(G.vel, G.t);
            v.x -= Math.sign(G.vel.x) * row * 1.6;
            v.z += sd * row * 1.4;
            v.y += Math.sin(G.t * 1.3 + i) * 0.4;
            this._e = this._e || new THREE.Euler();
            q.setFromEuler(this._e.set(0, yaw, 0));
            const flap = Math.cos(G.t * 9 + i * 0.7);
            m.compose(v, q, s.set(1, flap, 1));
            G.mesh.setMatrixAt(i, m);
          }
          G.mesh.instanceMatrix.needsUpdate = true;
        }
      }
    }
  }

  setTheme(theme) {
    this.theme = theme;
    this.makeEnv(theme);
    const c = (h) => new THREE.Color(h);
    this.skyU.uTop.value.set(theme.skyTop);
    this.skyU.uHorizon.value.set(theme.skyHorizon);
    this.skyU.uSun.value.set(theme.sun);
    this.skyU.uNight.value = theme.night ? 1 : 0;
    this.waterU.uColor.value.set(theme.water);
    this.waterU.uDeep.value.set(theme.waterDeep);
    this.waterU.uFoam.value.set(theme.foam);
    this.waterU.uFog.value.set(theme.fog);
    this.scene.fog = new THREE.Fog(theme.fog, 70, 250);
    this.hemi.color = c(theme.night ? '#b9a8ff' : '#ffffff');
    this.hemi.groundColor = c(theme.night ? '#3a2a7a' : theme.pier);
    this.hemi.intensity = theme.night ? 0.7 : 0.45;
    this.sun.color = c(theme.night ? '#ffd0f8' : '#fff0d8');
    this.sun.intensity = theme.night ? 1.7 : 3.0;
    this.clouds.visible = !theme.night;

    // scenery
    this.layers.forEach((L) => {
      this.scene.remove(L.mesh);
      L.mesh.dispose();
    });
    this.layers = [];
    const SETS = {
      islands: [['island', 6, 28, 75], ['cakeIsland', 2, 45, 85, 0.9, 1.1], ['floatRing', 5, 13, 26, 0.8, 1.1], ['duck', 3, 15, 32, 0.9, 1.2], ['sailboat', 3, 32, 75], ['lighthouse', 1, 70, 100]],
      buoys: [['buoy', 6, 12, 30, 0.9, 1.3], ['sailboat', 4, 28, 70], ['floatRing', 4, 14, 26], ['lighthouse', 2, 55, 95], ['island', 3, 40, 80], ['duck', 2, 16, 30]],
      icebergs: [['iceberg', 7, 24, 70, 0.8, 1.6], ['iceCream', 4, 35, 80, 0.9, 1.3], ['duck', 2, 15, 30], ['sailboat', 2, 35, 70]],
      neon: [['neon', 12, 22, 70, 0.8, 1.6], ['floatRing', 4, 14, 26], ['cakeIsland', 2, 50, 90]],
      planets: [['planet', 6, 70, 130, 1, 2.2], ['floatRing', 5, 14, 30], ['duck', 2, 18, 34], ['cakeIsland', 2, 50, 90]],
    };
    const set = SETS[theme.deco] || SETS.islands;
    const night = !!theme.night;
    const baseMat = night ? new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }) : toon('#ffffff', { vertexColors: true, rim: 0.25, roughness: 0.45 });
    const SPAN = 440;
    const mk = (key, n, d0, d1, s0 = 0.8, s1 = 1.2, extra = {}) => {
      const mat = extra.mat || baseMat;
      const mesh = new THREE.InstancedMesh(MODELS[key], mat, n);
      mesh.frustumCulled = false;
      const data = [];
      for (let i = 0; i < n; i++) {
        const side = (i + this.layers.length) % 2 ? 1 : -1;
        data.push({
          side,
          dist: d0 + Math.random() * (d1 - d0),
          z: -((i + Math.random() * 0.8) / n) * SPAN,
          y: extra.y ? extra.y[0] + Math.random() * (extra.y[1] - extra.y[0]) : key === 'planet' ? 12 + Math.random() * 30 : key === 'neon' ? -3 : key === 'floatRing' ? -2.25 : key === 'duck' ? -2.2 : -2.6,
          s: s0 + Math.random() * (s1 - s0),
          r: Math.random() * Math.PI * 2,
          bob: Math.random() * 6,
        });
      }
      if (extra.tints) for (let i = 0; i < n; i++) mesh.setColorAt(i, new THREE.Color(extra.tints[i % extra.tints.length]));
      const L = { key, mesh, data, span: SPAN, spin: extra.spin ?? (key === 'planet' ? 0.1 : key === 'neon' ? 0.4 : key === 'floatRing' ? 0.15 : 0), bobAmp: extra.bobAmp ?? (key === 'buoy' ? 0.35 : key === 'floatRing' || key === 'duck' ? 0.22 : key === 'balloon' ? 1.2 : 0.08), face: key === 'duck' || key === 'sailboat' };
      this.layers.push(L);
      this.scene.add(mesh);
      return L;
    };
    set.forEach(([key, n, d0, d1, s0, s1]) => mk(key, n, d0, d1, s0, s1));
    if (!night) mk('balloon', 6, 30, 95, 0.9, 1.4, { y: [16, 38], tints: ['#ff7ab8', '#ffd23f', '#5ac8fa', '#7cf0a8', '#b69cff', '#ff8c42'], spin: 0.05 });
    // sea life: dolphins jump next to the track, gulls cross the sky
    if (this.dolphins) {
      this.scene.remove(this.dolphins.mesh);
      this.dolphins.mesh.dispose();
      this.scene.remove(this.gulls.mesh);
      this.gulls.mesh.dispose();
    }
    const dm = new THREE.InstancedMesh(MODELS.dolphin, baseMat, 3);
    dm.frustumCulled = false;
    this.dolphins = { mesh: dm, list: [0, 1, 2].map(() => ({ t: -1 })), next: 2 + Math.random() * 3, on: !night };
    const gm = new THREE.InstancedMesh(MODELS.gull, night ? baseMat : toon('#ffffff', { vertexColors: true, rim: 0.2, side: THREE.DoubleSide }), 7);
    gm.frustumCulled = false;
    this.gulls = { mesh: gm, t: -1, next: 3 + Math.random() * 4, on: !night };
    this.scene.add(dm);
    this.scene.add(gm);
    this.hideAll(dm);
    this.hideAll(gm);

    // snow
    if (this.snow) {
      this.scene.remove(this.snow);
      this.snow.geometry.dispose();
      this.snow = null;
    }
    if (theme.snow || theme.night) {
      const N = 500;
      const g = new THREE.BufferGeometry();
      const pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 80;
        pos[i * 3 + 1] = Math.random() * 30;
        pos[i * 3 + 2] = -Math.random() * 120;
      }
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.snow = new THREE.Points(
        g,
        new THREE.PointsMaterial({ color: theme.snow ? '#ffffff' : theme.foam, size: theme.snow ? 0.35 : 0.22, transparent: true, opacity: 0.9, depthWrite: false })
      );
      this.snow.userData.night = !theme.snow;
      this.snow.frustumCulled = false;
      this.scene.add(this.snow);
    }
  }

  // focusX/Y/Z: world position of the runner (the shadow frustum follows it)
  update(dt, camera, focusZ, focusX = 0, focusY = 0) {
    this.time += dt;
    this.skyU.uTime.value = this.time;
    this.waterU.uTime.value = this.time;
    this.sky.position.copy(camera.position);
    this.water.position.x = camera.position.x;
    this.water.position.z = camera.position.z - 200;

    // sun follows the action (tight shadow frustum)
    this.sun.target.position.set(focusX, focusY, focusZ - 4);
    this.sun.position.copy(this.sun.target.position).add(SUN_OFFSET);

    const m = this._m;
    const q = this._q;
    const v = this._v;
    const s = this._s;
    // clouds drift & recycle
    this.cloudData.forEach((c, i) => {
      c.x += c.v * dt * 0.6;
      if (c.z > camera.position.z + 40) c.z -= 420;
      if (c.z < camera.position.z - 420) c.z += 420;
      v.set(c.x, c.y, c.z);
      q.identity();
      s.set(c.s, c.s * 0.8, c.s);
      m.compose(v, q, s);
      this.clouds.setMatrixAt(i, m);
    });
    this.clouds.instanceMatrix.needsUpdate = true;

    // scenery recycle (positions follow the track's bends)
    const Y = this._yAxis || (this._yAxis = new THREE.Vector3(0, 1, 0));
    const camZ = camera.position.z;
    for (const L of this.layers) {
      L.data.forEach((d, i) => {
        if (d.z > camZ + 40) d.z -= L.span;
        if (d.z < camZ - L.span + 40) d.z += L.span;
        d.r += dt * L.spin;
        const x = this.pathX(d.z) + d.side * d.dist;
        v.set(x, d.y + Math.sin(this.time * 0.8 + d.bob) * L.bobAmp, d.z);
        if (L.face) q.setFromAxisAngle(Y, d.side > 0 ? Math.PI * 0.75 + Math.sin(d.bob) * 0.4 : Math.PI * 0.25 + Math.sin(d.bob) * 0.4);
        else q.setFromAxisAngle(Y, d.r);
        if (L.key === 'floatRing' || L.key === 'duck') {
          this._e = this._e || new THREE.Euler();
          const tilt = this._q2 || (this._q2 = new THREE.Quaternion());
          tilt.setFromEuler(this._e.set(Math.sin(this.time * 1.1 + d.bob) * 0.06, 0, Math.cos(this.time * 0.9 + d.bob) * 0.06));
          q.premultiply(tilt);
        }
        s.setScalar(d.s);
        m.compose(v, q, s);
        L.mesh.setMatrixAt(i, m);
      });
      L.mesh.instanceMatrix.needsUpdate = true;
    }
    this.updateLife(dt, camera);

    if (this.snow) {
      const p = this.snow.geometry.attributes.position;
      const night = this.snow.userData.night;
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) - dt * (night ? 0.4 : 3.5);
        let z = p.getZ(i);
        if (y < -2) y += 30;
        if (z > camera.position.z + 5) z -= 120;
        if (z < camera.position.z - 120) z += 120;
        p.setY(i, y);
        p.setZ(i, z);
        p.setX(i, p.getX(i) + Math.sin(this.time + i) * dt * 0.5);
      }
      p.needsUpdate = true;
      this.snow.position.x = camera.position.x;
    }
  }
}
