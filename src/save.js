// ---------------------------------------------------------------------------
// Progress save. Uses the CrazyGames Data module when the SDK is available
// (synced to the player's CrazyGames account), localStorage otherwise.
// ---------------------------------------------------------------------------
import { CONFIG } from './config.js';
import { SDK } from './sdk.js';

function defaults() {
  return {
    v: 1,
    level: 1,
    coins: 0,
    skin: 'bella',
    owned: ['bella', 'benny'],
    upgrades: { snack: 0, veggie: 0, coin: 0 },
    daily: { lastDay: '', streak: 0, claimedToday: false },
    wheel: { last: 0 },
    missions: { day: '', list: [], bonusClaimed: false },
    gift: 0,
    giftsOpened: 0,
    keys: 0,
    hat: 'none',
    hats: ['none'],
    dye: 'none',
    dyes: ['none'],
    chestsOpened: 0,
    freeChest: 0,
    nonstop: true,
    bossesBeaten: 0,
    worldsSeen: 0,
    featuresSeen: [],
    stats: { junk: 0, veg: 0, walls: 0, gates: 0, coins: 0, levels: 0, bestMult: 0, plays: 0, threeStars: 0 },
    settings: { music: true, sfx: true, vibration: true, quality: 'auto' },
    firstPlay: Date.now(),
    lastPlay: Date.now(),
    tutorial: false,
  };
}

function merge(base, data) {
  if (!data || typeof data !== 'object') return base;
  for (const k of Object.keys(base)) {
    if (!(k in data)) continue;
    const b = base[k];
    const d = data[k];
    if (b && typeof b === 'object' && !Array.isArray(b) && d && typeof d === 'object' && !Array.isArray(d)) base[k] = merge(b, d);
    else if (typeof d === typeof b || b === null) base[k] = d;
  }
  return base;
}

let timer = null;

export const Save = {
  data: defaults(),

  load() {
    let raw = null;
    if (SDK.dataAvailable) raw = SDK.dataGet(CONFIG.SAVE_KEY);
    if (raw == null && !SDK.dataAvailable) {
      try {
        raw = window.localStorage.getItem(CONFIG.SAVE_KEY);
      } catch (e) {
        raw = null;
      }
    }
    if (raw) {
      try {
        this.data = merge(defaults(), JSON.parse(raw));
      } catch (e) {
        this.data = defaults();
      }
    }
    // sanity
    const d = this.data;
    d.level = Math.max(1, Math.floor(d.level) || 1);
    d.coins = Math.max(0, Math.floor(d.coins) || 0);
    if (!d.owned.includes('bella')) d.owned.push('bella');
    if (!d.owned.includes('benny')) d.owned.push('benny');
    if (!d.owned.includes(d.skin)) d.skin = 'bella';
    if (!d.hats.includes(d.hat)) d.hat = 'none';
    if (!d.dyes.includes(d.dye)) d.dye = 'none';
    d.keys = Math.max(0, Math.min(3, d.keys | 0));
    return d;
  },

  save(immediate = false) {
    clearTimeout(timer);
    const write = () => {
      this.data.lastPlay = Date.now();
      const json = JSON.stringify(this.data);
      let ok = false;
      if (SDK.dataAvailable) ok = SDK.dataSet(CONFIG.SAVE_KEY, json);
      if (!ok) {
        try {
          window.localStorage.setItem(CONFIG.SAVE_KEY, json);
        } catch (e) {
          /* storage blocked (private mode) - progress lives for this session only */
        }
      }
    };
    if (immediate) write();
    else timer = setTimeout(write, 250);
  },

  reset() {
    const settings = this.data.settings;
    this.data = defaults();
    this.data.settings = settings;
    this.save(true);
  },
};

export function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function dayDiff(a, b) {
  // whole days between two YYYY-MM-DD keys
  const pa = a.split('-').map(Number);
  const pb = b.split('-').map(Number);
  const da = Date.UTC(pa[0], pa[1] - 1, pa[2]);
  const db = Date.UTC(pb[0], pb[1] - 1, pb[2]);
  return Math.round((db - da) / 86400000);
}
