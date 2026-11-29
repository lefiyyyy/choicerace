// ---------------------------------------------------------------------------
// Belly Blitz - boot sequence
// SDK init -> loadingStart -> load save + fonts -> build scene -> loadingStop
// Players land directly on the start line: one drag/tap starts the run.
// ---------------------------------------------------------------------------
import { SDK } from './sdk.js';
import { Save } from './save.js';
import { Audio } from './audio.js';
import { Game } from './game.js';
import { UI } from './ui.js';
import { CONFIG } from './config.js';
import { startCover } from './cover.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function setLoad(p, msg) {
  const f = document.getElementById('load-fill');
  if (f) f.style.width = p + '%';
  const t = document.getElementById('load-msg');
  if (t && msg) t.textContent = msg;
}

function commonFixes() {
  // CrazyGames "common fixes": no page scroll, no context menu, no text selection
  window.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault());
  // audio must be (re)started from a user gesture (iOS interrupts AudioContext)
  const unlock = () => {
    Audio.unlock();
    Audio.startPending();
  };
  ['pointerdown', 'touchend', 'keydown', 'click'].forEach((ev) => document.addEventListener(ev, unlock, { passive: true }));
}

async function boot() {
  commonFixes();
  setLoad(8, 'Warming up the fryer...');
  await SDK.init();
  SDK.loadingStart();
  setLoad(25, 'Unpacking snacks...');
  Save.load();
  try {
    await Promise.race([Promise.all([document.fonts.load('40px "Lilita One"'), document.fonts.load('600 20px "Fredoka"'), document.fonts.load('700 20px "Fredoka"')]), sleep(2500)]);
  } catch (e) {
    /* fonts are optional */
  }
  setLoad(45, 'Inflating beach balls...');
  Audio.setPlatformMute(SDK.muteAudio);
  SDK.onSettings((s) => Audio.setPlatformMute(!!(s && s.muteAudio)));
  await sleep(16);

  const canvas = document.getElementById('game');
  const ui = new UI();
  const game = new Game(canvas, ui);
  window.__game = game; // handy for QA in the console
  window.__save = Save;
  try {
    game.init();
  } catch (e) {
    console.error(e);
    document.getElementById('load-msg').textContent = 'Your browser could not start WebGL. Please enable hardware acceleration and reload.';
    return;
  }
  setLoad(70, 'Polishing the track...');
  await sleep(16);
  ui.attach(game);
  game.loadLevel(Save.data.level);
  // marketing capture mode (covers / preview video opening frame)
  const cover = new URLSearchParams(location.search).get('cover');
  if (cover) startCover(game, cover);
  setLoad(100, 'Ready!');
  SDK.reportProgress(((Save.data.level - 1) / CONFIG.FINISH_LEVEL_FOR_100) * 100);
  SDK.loadingStop();

  // pause (silently) when the tab is hidden
  document.addEventListener('visibilitychange', () => {
    const hidden = document.visibilityState === 'hidden';
    Audio.setHidden(hidden);
    if (hidden && (game.state === 'run' || game.state === 'finish') && !game.paused) ui.openPause(true);
  });

  await sleep(150);
  const ls = document.getElementById('loading');
  ls.classList.add('done');
  setTimeout(() => ls.remove(), 600);
}

boot();
