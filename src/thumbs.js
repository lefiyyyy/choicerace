// Renders 3D thumbnails (skins, food, coin) into data URLs for the DOM UI,
// so menus share the exact look of the game world.
import * as THREE from 'three';
import { Character } from './scene/character.js';
import { MODELS } from './scene/models.js';
import { toon } from './scene/materials.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

let R = null;
let scene;
let cam;
const cache = {};

function setup() {
  if (R) return;
  const c = document.createElement('canvas');
  R = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1);
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.NeutralToneMapping;
  scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(R);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight('#ffffff', '#c7b6ff', 0.8));
  const d = new THREE.DirectionalLight('#fff3df', 2.4);
  d.position.set(-2, 4, 5);
  scene.add(d);
  cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
}

export function itemThumb(key, size = 128) {
  const id = `item:${key}:${size}`;
  if (cache[id]) return cache[id];
  setup();
  R.setSize(size, size, false);
  const m = new THREE.Mesh(MODELS[key], toon('#ffffff', { vertexColors: true, rim: 0.3 }));
  const bs = MODELS[key].boundingSphere || (MODELS[key].computeBoundingSphere(), MODELS[key].boundingSphere);
  m.position.copy(bs.center).multiplyScalar(-1);
  const g = new THREE.Group();
  g.add(m);
  if (key === 'coin') g.rotation.y = 0.35;
  else if (key === 'pizza') g.rotation.set(0.9, 0.4, 0);
  else g.rotation.set(0.25, -0.5, 0);
  scene.add(g);
  const dist = bs.radius / Math.sin(THREE.MathUtils.degToRad(15)) * 0.98;
  cam.position.set(0, 0, dist);
  cam.lookAt(0, 0, 0);
  R.setClearColor(0x000000, 0);
  R.render(scene, cam);
  const url = R.domElement.toDataURL('image/png');
  scene.remove(g);
  cache[id] = url;
  return url;
}

export function skinThumb(skin, size = 192, weight = 55, framing = 'body') {
  const id = `skin:${skin.id}:${skin.acc.join('+')}:${skin.top}:${skin.bottom}:${size}:${weight}:${framing}`;
  if (cache[id]) return cache[id];
  setup();
  R.setSize(size, size, false);
  const ch = new Character(skin, { outline: true, shadows: false });
  ch.setWeight(weight, true);
  ch.setMode('idle');
  ch.time = 4.5; // pose without wave
  ch.update(1 / 60);
  scene.add(ch.root);
  if (framing === 'head') {
    cam.position.set(0.3, 1.9, 1.3);
    cam.lookAt(0, 1.79, 0);
  } else {
    cam.position.set(0.9, 1.5, 4.6);
    cam.lookAt(0, 1.08, 0);
  }
  R.setClearColor(0x000000, 0);
  R.render(scene, cam);
  const url = R.domElement.toDataURL('image/png');
  scene.remove(ch.root);
  ch.dispose();
  cache[id] = url;
  return url;
}
