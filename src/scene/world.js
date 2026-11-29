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

export class World {
  constructor(scene, quality) {
    this.scene = scene;
    this.quality = quality;
    this.time = 0;
    this.group = new THREE.Group();
    scene.add(this.group);

    // --- lights ---
    this.hemi = new THREE.HemisphereLight('#ffffff', '#b9a6ff', 1.55);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff6e6', 2.1);
    this.sun.position.set(-6, 14, -8);
    this.sun.castShadow = quality.shadows;
    this.sun.shadow.mapSize.set(quality.shadowSize, quality.shadowSize);
    const sc = this.sun.shadow.camera;
    sc.left = -12;
    sc.right = 12;
    sc.top = 14;
    sc.bottom = -14;
    sc.near = 1;
    sc.far = 45;
    this.sun.shadow.bias = -0.0015;
    this.sun.shadow.normalBias = 0.02;
    scene.add(this.sun);
    scene.add(this.sun.target);

    // --- sky dome ---
    this.skyU = {
      uTop: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uSun: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0.3, 0.35, -1).normalize() },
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
            // foam hugging the pier
            float ex = abs(abs(vW.x) - 4.7);
            float edge = (1.0 - smoothstep(0.0, 1.6, ex)) * step(0.45, noise(vec2(vW.z * 0.8 + uTime * 2.0, vW.x)));
            col = mix(col, uFoam, edge * 0.8);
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

    // --- scenery ---
    this.decoMesh = null;
    this.decoData = [];

    // --- snow ---
    this.snow = null;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3();
    this._s = new THREE.Vector3();
  }

  setTheme(theme) {
    this.theme = theme;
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
    this.hemi.intensity = theme.night ? 1.25 : 1.55;
    this.sun.color = c(theme.night ? '#ffd0f8' : '#fff6e6');
    this.sun.intensity = theme.night ? 1.4 : 2.1;
    this.clouds.visible = !theme.night;

    // scenery
    if (this.decoMesh) {
      this.scene.remove(this.decoMesh);
      this.decoMesh.dispose();
    }
    const key = { islands: 'island', buoys: 'buoy', icebergs: 'iceberg', neon: 'neon', planets: 'planet' }[theme.deco] || 'island';
    const mat = theme.night ? new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }) : toon('#ffffff', { vertexColors: true, rim: 0.25 });
    const n = 18;
    this.decoMesh = new THREE.InstancedMesh(MODELS[key], mat, n);
    this.decoMesh.frustumCulled = false;
    this.decoData = [];
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1;
      const far = key === 'planet' ? 70 + Math.random() * 60 : 22 + Math.random() * 45;
      this.decoData.push({
        x: side * far,
        z: -i * 24 - Math.random() * 10,
        y: key === 'planet' ? 10 + Math.random() * 30 : key === 'buoy' ? -2.6 : key === 'neon' ? -3 : -2.6,
        s: key === 'planet' ? 1 + Math.random() * 1.5 : key === 'buoy' ? 0.9 + Math.random() * 0.5 : 0.8 + Math.random() * 0.9,
        r: Math.random() * Math.PI * 2,
        bob: Math.random() * 6,
      });
    }
    this.scene.add(this.decoMesh);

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

  update(dt, camera, focusZ, focusX = 0) {
    this.time += dt;
    this.skyU.uTime.value = this.time;
    this.waterU.uTime.value = this.time;
    this.sky.position.copy(camera.position);
    this.water.position.x = camera.position.x;
    this.water.position.z = camera.position.z - 200;

    // sun follows the action (tight shadow frustum)
    this.sun.target.position.set(focusX * 0.5, 0, focusZ - 4);
    this.sun.position.set(focusX * 0.5 - 6, 16, focusZ - 12);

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

    // scenery recycle
    const span = this.decoData.length * 24;
    this.decoData.forEach((d, i) => {
      if (d.z > camera.position.z + 30) d.z -= span;
      if (d.z < camera.position.z - span) d.z += span;
      d.r += dt * (this.theme.deco === 'planets' ? 0.1 : this.theme.deco === 'neon' ? 0.4 : 0);
      v.set(d.x, d.y + Math.sin(this.time * 0.8 + d.bob) * (this.theme.deco === 'buoys' ? 0.35 : 0.08), d.z);
      q.setFromAxisAngle(this._yAxis || (this._yAxis = new THREE.Vector3(0, 1, 0)), d.r);
      s.setScalar(d.s);
      m.compose(v, q, s);
      this.decoMesh.setMatrixAt(i, m);
    });
    this.decoMesh.instanceMatrix.needsUpdate = true;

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
