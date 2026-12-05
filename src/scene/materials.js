// Shared toon materials, outline shader, text textures.
import * as THREE from 'three';

let gradient = null;
export function toonGradient() {
  if (gradient) return gradient;
  const data = new Uint8Array([110, 170, 225, 255]);
  gradient = new THREE.DataTexture(data, 4, 1, THREE.RedFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.generateMipmaps = false;
  gradient.needsUpdate = true;
  return gradient;
}

// adds a soft rim light (and optional albedo "lift" that keeps shadows colourful) to any lit material
export function addRim(mat, strength = 0.32, color = '#ffffff', lift = 0) {
  mat.userData.rim = { value: new THREE.Color(color).multiplyScalar(strength) };
  mat.userData.lift = { value: lift };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRim = mat.userData.rim;
    shader.uniforms.uLift = mat.userData.lift;
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'uniform vec3 uRim;\nuniform float uLift;\nvoid main() {')
      .replace(
        '#include <opaque_fragment>',
        `{
          float rimF = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0);
          outgoingLight += uRim * smoothstep(0.55, 0.92, rimF);
          outgoingLight += diffuseColor.rgb * uLift;
        }
        #include <opaque_fragment>`
      );
  };
  mat.customProgramCacheKey = () => 'rim2';
  return mat;
}

// Shared "toy" material: soft PBR (lit by the sky environment map) + rim light.
// Kept under the historic name `toon` so every call site gets the new look.
const cache = new Map();
export function toon(color, { rim = 0.28, emissive = null, vertexColors = false, transparent = false, opacity = 1, side = THREE.FrontSide, roughness = 0.55, metalness = 0, lift = 0.04 } = {}) {
  const key = `${color}|${rim}|${emissive}|${vertexColors}|${transparent}|${opacity}|${side}|${roughness}|${metalness}|${lift}`;
  if (cache.has(key)) return cache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, vertexColors, transparent, opacity, side, roughness, metalness });
  if (emissive) {
    m.emissive = new THREE.Color(emissive);
    m.emissiveIntensity = 1;
  }
  if (rim > 0 || lift > 0) addRim(m, rim, '#ffffff', lift);
  cache.set(key, m);
  return m;
}
export function toonUnique(color, opts = {}) {
  const { rimStrength = 0.28, lift = 0.04, roughness = 0.55, metalness = 0, ...rest } = opts;
  const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, ...rest });
  if (rimStrength > 0 || lift > 0) addRim(m, rimStrength, '#ffffff', lift);
  return m;
}

// constant-world-width inverted hull outline
export function outlineMaterial(color = '#2a1740', thickness = 0.022) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uT: { value: thickness } },
    vertexShader: `
      uniform float uT;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        mv.xyz += n * uT;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor;
      void main() { gl_FragColor = vec4(uColor, 1.0); }`,
    side: THREE.BackSide,
  });
}

// Canvas text texture (gates, signs, labels)
export function textTexture(lines, { w = 512, h = 256, bg = null, fg = '#ffffff', stroke = '#2a1740', strokeW = 14, font = 'Lilita One', size = 150, radius = 40, border = null, sub = null, subSize = 60 } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (bg) {
    g.fillStyle = bg;
    roundRect(g, 6, 6, w - 12, h - 12, radius);
    g.fill();
    if (border) {
      g.lineWidth = 12;
      g.strokeStyle = border;
      g.stroke();
    }
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  const arr = Array.isArray(lines) ? lines : [lines];
  const cy = sub ? h * 0.42 : h * 0.53;
  arr.forEach((txt, i) => {
    g.font = `${size}px "${font}", sans-serif`;
    const y = cy + (i - (arr.length - 1) / 2) * size * 0.95;
    if (stroke) {
      g.lineWidth = strokeW;
      g.strokeStyle = stroke;
      g.strokeText(txt, w / 2, y);
    }
    g.fillStyle = fg;
    g.fillText(txt, w / 2, y);
  });
  if (sub) {
    g.font = `${subSize}px "${font}", sans-serif`;
    g.lineWidth = strokeW * 0.6;
    g.strokeStyle = stroke;
    g.strokeText(sub, w / 2, h * 0.8);
    g.fillStyle = fg;
    g.fillText(sub, w / 2, h * 0.8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export function stripeTexture(a, b, stripes = 2, size = 64) {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = size * stripes;
  const g = c.getContext('2d');
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 === 0 ? a : b;
    g.fillRect(0, i * size, 8, size);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter;
  return t;
}

export function checkerTexture(a = '#ffffff', b = '#2a1740', n = 8) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const s = 128 / n;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      g.fillStyle = (x + y) % 2 ? a : b;
      g.fillRect(x * s, y * s, s, s);
    }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter;
  return t;
}
