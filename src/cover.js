// ---------------------------------------------------------------------------
// Marketing capture mode (not reachable by players): ?cover=landscape|portrait|square
// Stages a hero shot in the real game world for the CrazyGames cover images
// and the opening frame of the preview videos.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { SKINS } from './config.js';
import { Character } from './scene/character.js';
import { MODELS } from './scene/models.js';
import { toon } from './scene/materials.js';

export function startCover(game, kind) {
  document.body.classList.add('cover-mode', 'cover-' + kind);
  game.loadLevel(1);
  game.ui.closeAll();
  game.state = 'cover';
  const scene = game.scene;
  const hero = game.player;
  hero.setSkin(SKINS.find((s) => s.id === 'bella'));
  hero.root.add(game.boardMesh);
  hero.setWeight(215, true);
  hero.setMode('air');
  hero.root.rotation.y = -0.25;
  hero.mouthOpen = 99;
  hero.setExpr('joy', 1e9);
  const kid = new Character(SKINS.find((s) => s.id === 'benny'), { shadows: true });
  kid.setWeight(16, true);
  kid.setMode('run');
  kid.speed01 = 1.2;
  kid.setExpr('joy', 1e9);
  scene.add(kid.root);
  const mat = toon('#ffffff', { vertexColors: true, rim: 0.3 });
  const props = [];
  const add = (key, x, y, z, s, rx, ry, rz) => {
    const m = new THREE.Mesh(MODELS[key], mat);
    m.position.set(x, y, z);
    m.scale.setScalar(s);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    scene.add(m);
    props.push({ m, y, ph: Math.random() * 6 });
  };
  const layout = {
    landscape: { hero: [1.3, 0.35, 0], k: 1.35, kid: [-0.9, 0, -2.6], cam: [0.35, 1.85, 4.9], look: [0.85, 1.95, 0], fov: 52 },
    portrait: { hero: [0.1, 0.3, 0], k: 1.6, kid: [-1.35, 0, -2.8], cam: [0, 1.6, 5.6], look: [0, 2.6, 0], fov: 62 },
    square: { hero: [0.35, 0.3, 0], k: 1.5, kid: [-1.5, 0, -2.6], cam: [0.2, 1.7, 5.2], look: [0.35, 2.35, 0], fov: 58 },
  }[kind] || {};
  const [hx, hy, hz] = layout.hero;
  hero.root.position.set(hx, hy, hz);
  hero.root.scale.setScalar(layout.k);
  const K = layout.k;
  kid.root.position.set(...layout.kid);
  kid.root.rotation.y = 0.5;
  // flying snacks around the hero
  if (kind === 'landscape') add('burger', hx - 1.2 * K, hy + 2.5 * K, hz + 1.2, 1.5, 0.4, 0.5, -0.3);
  else add('burger', hx - 1.75 * K, hy + 2.7 * K, hz + 0.6, 1.7, 0.4, 0.5, -0.3);
  add('donut', hx + 1.75 * K, hy + 3.0 * K, hz + 0.3, 1.6, 0.2, -0.4, 0.3);
  add('fries', hx + 1.95 * K, hy + 1.0 * K, hz + 1.0, 1.6, 0.2, -0.6, 0.25);
  add('pizza', hx - 2.5 * K, hy + 1.2 * K, hz + 0.6, 1.6, 1.2, 0.5, 0.5);
  add('burger', hx + 0.8 * K, hy + 4.1 * K, hz - 0.9, 1.3, -0.3, 0.8, 0.2);
  add('coin', hx - 0.8 * K, hy + 3.9 * K, hz + 0.4, 1.4, 0, 0.5, 0.2);
  add('coin', hx + 2.7 * K, hy + 2.2 * K, hz - 0.5, 1.2, 0, -0.6, -0.2);
  add('coin', hx - 2.9 * K, hy + 2.6 * K, hz - 0.6, 1.1, 0, 0.8, 0.1);
  add('broccoli', layout.kid[0] - 1.1, 0.3, layout.kid[2] - 0.6, 1.4, 0, 0.4, 0);
  add('carrot', layout.kid[0] + 0.9, 0.3, layout.kid[2] - 1.2, 1.4, 0, -0.4, 0);
  game.blob.visible = false;
  const cam = game.camera;
  cam.fov = layout.fov;
  cam.updateProjectionMatrix();
  const look = new THREE.Vector3(...layout.look);
  cam.position.set(...layout.cam);
  cam.lookAt(look);
  // title overlay
  const t = document.createElement('div');
  t.className = 'cover-title';
  t.innerHTML = '<span class="l1">BELLY</span><span class="l2">BLITZ</span>';
  document.getElementById('ui').appendChild(t);
  let time = 0;
  game.coverMode = {
    update(dt) {
      time += dt;
      hero.time = 1.3;
      hero.update(0);
      kid.update(dt);
      props.forEach((p) => {
        p.m.position.y = p.y + Math.sin(time * 2 + p.ph) * 0.06;
      });
      if (time < 0.1) game.fx.confetti(new THREE.Vector3(hx, hy + 5, hz - 1), 60, 9, 2);
      game.fx.update(dt * 0.2);
      game.world.update(dt, cam, 0, 0);
      game.view.update(dt, 0);
      cam.position.set(...layout.cam);
      cam.lookAt(look);
    },
  };
  window.COVER_READY = true;
}
