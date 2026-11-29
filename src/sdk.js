// ---------------------------------------------------------------------------
// CrazyGames HTML5 SDK v3 wrapper.
// - Safe everywhere: if the SDK script is missing/blocked or the environment is
//   "disabled", every call becomes a no-op and the game keeps working.
// - Tracks gameplay state so gameplayStart/gameplayStop are never double-fired.
// Docs: https://docs.crazygames.com/sdk/intro/
// ---------------------------------------------------------------------------
import { CONFIG } from './config.js';

const listeners = new Set();
let sdk = null;
let env = 'disabled';
let ready = false;
let playing = false;
let loading = false;
let adPlaying = false;

function log(...a) {
  if (env === 'local') console.log('[CG]', ...a);
}

function safe(fn, fallback) {
  try {
    return fn();
  } catch (e) {
    log('sdk call failed', e);
    return fallback;
  }
}

export const SDK = {
  get environment() {
    return env;
  },
  get ready() {
    return ready;
  },
  get adPlaying() {
    return adPlaying;
  },

  async init() {
    const cg = window.CrazyGames && window.CrazyGames.SDK;
    if (!cg) return false;
    try {
      await Promise.race([cg.init(), new Promise((_, rej) => setTimeout(() => rej(new Error('sdk init timeout')), 8000))]);
      env = cg.environment || 'disabled';
      if (env === 'local' || env === 'crazygames') {
        sdk = cg;
        ready = true;
        safe(() =>
          sdk.game.addSettingsChangeListener((s) => {
            listeners.forEach((l) => l(s));
          })
        );
      }
    } catch (e) {
      console.warn('CrazyGames SDK unavailable, continuing without it.', e);
    }
    return ready;
  },

  // ---- game module ----
  loadingStart() {
    if (!ready || loading) return;
    loading = true;
    safe(() => sdk.game.loadingStart());
  },
  loadingStop() {
    if (!ready || !loading) return;
    loading = false;
    safe(() => sdk.game.loadingStop());
  },
  gameplayStart() {
    if (playing) return;
    playing = true;
    if (ready) safe(() => sdk.game.gameplayStart());
  },
  gameplayStop() {
    if (!playing) return;
    playing = false;
    if (ready) safe(() => sdk.game.gameplayStop());
  },
  get isPlaying() {
    return playing;
  },
  happytime() {
    if (ready) safe(() => sdk.game.happytime());
  },
  reportProgress(pct) {
    if (!ready) return;
    const p = Math.max(0, Math.min(100, Math.round(pct)));
    safe(() => sdk.game.reportGameCompletedPercentage && sdk.game.reportGameCompletedPercentage(p));
  },
  setContext(ctx) {
    if (ready) safe(() => sdk.game.setGameContext && sdk.game.setGameContext(ctx));
  },
  clearContext() {
    if (ready) safe(() => sdk.game.clearGameContext && sdk.game.clearGameContext());
  },

  // ---- settings ----
  get muteAudio() {
    return ready ? !!safe(() => sdk.game.settings.muteAudio, false) : false;
  },
  onSettings(fn) {
    listeners.add(fn);
  },

  // ---- user / device ----
  get deviceType() {
    // 'desktop' | 'tablet' | 'mobile' ; never rely on touch detection (CrazyGames requirement)
    if (ready) {
      const t = safe(() => sdk.user.systemInfo.device.type, null);
      if (t) return t;
    }
    const ua = navigator.userAgent || '';
    if (/iPad|Tablet/i.test(ua)) return 'tablet';
    if (/Mobi|Android|iPhone/i.test(ua)) return 'mobile';
    return 'desktop';
  },

  // ---- data module (progress save, synced to CrazyGames account) ----
  get dataAvailable() {
    return ready && !!safe(() => sdk.data, null);
  },
  dataGet(key) {
    return safe(() => sdk.data.getItem(key), null);
  },
  dataSet(key, value) {
    return safe(() => {
      sdk.data.setItem(key, value);
      return true;
    }, false);
  },

  // ---- ads (disabled during Basic Launch; see CONFIG.ADS_ENABLED) ----
  get adsEnabled() {
    return CONFIG.ADS_ENABLED && ready;
  },
  /**
   * Request a video ad. Resolves to true when it finished (reward should be granted for rewarded ads).
   * hooks.onStart / hooks.onEnd let the game pause + mute and resume around the ad.
   */
  requestAd(type, hooks = {}) {
    return new Promise((resolve) => {
      if (!this.adsEnabled) return resolve(false);
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        adPlaying = false;
        hooks.onEnd && hooks.onEnd();
        resolve(ok);
      };
      try {
        sdk.ad.requestAd(type, {
          adStarted: () => {
            adPlaying = true;
            hooks.onStart && hooks.onStart();
          },
          adFinished: () => finish(true),
          adError: (e) => {
            log('ad error', e);
            finish(false);
          },
        });
      } catch (e) {
        finish(false);
      }
      // safety net: never leave the game paused forever
      setTimeout(() => finish(false), 60000);
    });
  },
};
