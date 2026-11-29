// ---------------------------------------------------------------------------
// UI + meta-progression controller: HUD, home, results, wardrobe, upgrades,
// daily streak, lucky wheel, missions, gifts, settings, pause.
// ---------------------------------------------------------------------------
import { CONFIG, SKINS, UPGRADES, upgradeCost, DAILY_REWARDS, WHEEL, WHEEL_COOLDOWN_MS, MISSION_TYPES, GOALS, FEATURES, WORLDS, worldIndexOf, worldOf, sizeTier, HATS, DYES, CHESTS, lookFor } from './config.js';
import { Save, todayKey, dayDiff } from './save.js';
import { SDK } from './sdk.js';
import { Audio } from './audio.js';
import { ICON } from './icons.js';
import { itemThumb, skinThumb } from './thumbs.js';
import { chestModel } from './scene/models.js';
import { rng, goalFor, bossWeight } from './level.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const el = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
const fmt = (n) => {
  n = Math.round(n);
  if (n >= 100000) return Math.round(n / 1000) + 'K';
  if (n >= 10000) return (n / 1000).toFixed(1).replace('.0', '') + 'K';
  return String(n);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const KEY_SVG = '<svg viewBox="0 0 48 48" class="ico"><circle cx="15" cy="17" r="10" fill="#ffd23f" stroke="#2a1740" stroke-width="3.5"/><circle cx="15" cy="17" r="3.5" fill="#2a1740"/><path d="M22 22 L41 41 M33 33 L38 28 M37 37 L41 33" stroke="#2a1740" stroke-width="7" stroke-linecap="round"/><path d="M22 22 L41 41 M33 33 L38 28 M37 37 L41 33" stroke="#ffd23f" stroke-width="3.5" stroke-linecap="round"/></svg>';
const FREE_CHEST_MS = 2 * 60 * 60 * 1000;

export class UI {
  constructor() {
    this.root = $('#ui');
    this.modals = [];
    this.floatPool = [];
    this.last = {};
    this.dailyShownFor = '';
  }

  attach(game) {
    this.game = game;
    this.device = SDK.deviceType;
    document.body.classList.add('dev-' + this.device);
    this.coinImg = itemThumb('coin', 96);
    this.foodImg = { burger: itemThumb('burger', 128), broccoli: itemThumb('broccoli', 128), coin: this.coinImg, donut: itemThumb('donut', 128) };
    this.chestImg = {};
    this.chestOpenImg = {};
    for (const t of ['wood', 'silver', 'gold', 'key']) {
      chestModel(t, false);
      chestModel(t, true);
      this.chestImg[t] = itemThumb('chest_' + t, 160);
      this.chestOpenImg[t] = itemThumb('chest_' + t + '_open', 160);
    }
    this.buildHud();
    this.buildHome();
    this.floats = $('#floats');
    for (let i = 0; i < 28; i++) {
      const f = el('<div class="float"></div>');
      this.floats.appendChild(f);
      this.floatPool.push(f);
    }
    this.floatIdx = 0;
    this.ensureMissions();
    // keyboard-layout aware key labels (AZERTY shows Q instead of A)
    this.keyA = 'A';
    this.keyD = 'D';
    try {
      if (navigator.keyboard && navigator.keyboard.getLayoutMap)
        navigator.keyboard.getLayoutMap().then((m) => {
          this.keyA = (m.get('KeyA') || 'a').toUpperCase();
          this.keyD = (m.get('KeyD') || 'd').toUpperCase();
          if (this.spec && this.game.state === 'home') this.renderHome();
        }).catch(() => {});
    } catch (e) {
      /* not supported */
    }
    // settings
    const st = Save.data.settings;
    Audio.setPrefs(st.music, st.sfx, st.vibration);
  }

  // ======================================================================= HUD
  buildHud() {
    const hud = el(`
      <div id="hud" class="hidden">
        <button class="btn-icon pause-btn" data-act="pause" aria-label="Pause">${ICON.pause}</button>
        <div class="prog-wrap">
          <div class="lvl-pill"><span>LV</span><b id="hud-lvl">1</b></div>
          <div class="prog"><div class="prog-fill" id="hud-fill"></div><div class="prog-runner" id="hud-runner"></div></div>
          <div class="flag-pill"><svg viewBox="0 0 24 24" class="ico"><rect x="4" y="3" width="3" height="19" fill="#2a1740"/><path d="M7 4h13l-3 4 3 4H7z" fill="#ff5fa2" stroke="#2a1740" stroke-width="1.6"/></svg></div>
        </div>
        <div class="goal-chip" id="hud-goal"></div>
        <div class="coin-pill hud-coins"><img src="${this.coinImg}" alt=""><b id="hud-coins">0</b></div>
        <div class="key-pill hud-keys" id="hud-keys"></div>
        <div class="combo" id="hud-combo"><b>x0</b><span>COMBO</span><i><em></em></i></div>
        <div class="wbadge" id="wbadge"><b>50</b><span>SNACKY</span></div>
        <div class="fever-frame" id="fever"></div>
        <div class="boss-ui hidden" id="boss-ui">
          <div class="boss-bar"><div class="boss-you">YOU</div><div class="boss-track"><div class="boss-knob" id="boss-knob"></div></div><div class="boss-them">BOSS</div></div>
          <button class="tap-btn" id="tap-btn">TAP! TAP! TAP!</button>
        </div>
        <div class="scale-read hidden" id="scale-read">0</div>
      </div>`);
    this.root.appendChild(hud);
    this.hudEl = hud;
    $('[data-act=pause]', hud).addEventListener('click', () => {
      Audio.play('click');
      this.openPause();
    });
    const tap = $('#tap-btn', hud);
    tap.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.game.bossTap();
    });
    this.bannerEl = el('<div id="banner"></div>');
    this.root.appendChild(this.bannerEl);
    this.stamp = el('<div id="stamp"></div>');
    this.root.appendChild(this.stamp);
  }

  hud(d) {
    const L = this.last;
    const wb = $('#wbadge');
    const rw = Math.round(d.w);
    if (L.w !== rw) {
      const up = L.w != null && rw > L.w;
      const down = L.w != null && rw < L.w;
      wb.firstElementChild.textContent = rw;
      wb.lastElementChild.textContent = sizeTier(rw);
      if (up || down) {
        wb.classList.remove('pulse-up', 'pulse-down');
        void wb.offsetWidth;
        wb.classList.add(up ? 'pulse-up' : 'pulse-down');
      }
      L.w = rw;
    }
    if (L.helps !== d.helps) {
      wb.dataset.h = d.helps;
      L.helps = d.helps;
    }
    const show = d.visible && (d.state === 'run' || d.state === 'finish' || d.state === 'home');
    wb.style.transform = `translate(${d.sx.toFixed(1)}px, ${d.sy.toFixed(1)}px) translate(-50%, -100%)`;
    wb.style.opacity = show ? 1 : 0;
    const p = Math.round(d.progress * 1000) / 10;
    if (L.p !== p) {
      $('#hud-fill').style.width = p + '%';
      $('#hud-runner').style.left = p + '%';
      L.p = p;
    }
    if (L.coins !== d.coins) {
      $('#hud-coins').textContent = fmt(d.coins);
      const cp = $('.hud-coins');
      cp.classList.remove('bump');
      void cp.offsetWidth;
      cp.classList.add('bump');
      L.coins = d.coins;
    }
    if (L.combo !== d.combo) {
      const c = $('#hud-combo');
      c.classList.toggle('on', d.combo >= 3);
      c.firstElementChild.textContent = 'x' + d.combo;
      $('em', c).style.width = Math.min(100, (d.combo / 20) * 100) + '%';
      c.classList.remove('bump');
      void c.offsetWidth;
      c.classList.add('bump');
      L.combo = d.combo;
    }
    if (this.game.spec && this.game.spec.goal.type === 'scale' && d.state === 'run') {
      const diff = rw - this.game.spec.goal.target;
      const t = diff === 0 ? 'ON TARGET!' : diff > 0 ? `${diff} OVER` : `${-diff} UNDER`;
      if (L.scaleT !== t) {
        $('#hud-goal .goal-sub').textContent = t;
        L.scaleT = t;
      }
    }
    if (this.game.spec && this.game.spec.goal.type === 'boss' && d.state === 'run') {
      const ok = rw >= this.game.spec.goal.target;
      if (L.bossOk !== ok) {
        $('#hud-goal .goal-sub').textContent = ok ? 'HEAVY ENOUGH!' : 'KEEP EATING!';
        $('#hud-goal').classList.toggle('ok', ok);
        L.bossOk = ok;
      }
    }
  }

  hudCoins() {}

  float(text, pos, cls = 'neutral', big = false) {
    const p = this.game.project(pos);
    if (!p.ok) return;
    const f = this.floatPool[this.floatIdx++ % this.floatPool.length];
    f.textContent = text;
    f.className = 'float';
    f.style.left = p.x + (Math.random() - 0.5) * 30 + 'px';
    f.style.top = p.y + 'px';
    void f.offsetWidth;
    f.className = `float show ${cls}${big ? ' big' : ''}`;
  }

  banner(text, cls = '') {
    this.showBanner(text, cls);
  }

  showBanner(text, cls = '') {
    const b = this.bannerEl;
    b.textContent = text;
    b.className = '';
    void b.offsetWidth;
    b.className = 'show ' + cls;
  }

  multStamp(text) {
    const s = this.stamp;
    s.textContent = text;
    s.className = '';
    void s.offsetWidth;
    s.className = 'show';
  }

  setFever(on) {
    $('#fever').classList.toggle('on', on);
    document.body.classList.toggle('fever', on);
  }

  enterFinish(type) {
    $('.prog-wrap').classList.add('done');
    $('#hud-goal').classList.add('done');
    if (type === 'smash') this.showBanner('SMASH TIME!', 'smash');
    else if (type === 'squeeze') this.showBanner('SQUEEZE!', 'squeeze');
    else if (type === 'scale') this.showBanner('WEIGH-IN!', 'power');
    else this.showBanner('SUMO SHOWDOWN!', 'boss');
  }

  scaleReadout(n) {
    const r = $('#scale-read');
    r.classList.remove('hidden');
    r.textContent = n;
  }

  bossStart(w, b) {
    $('#boss-ui').classList.remove('hidden');
    this.bossMeter(0);
    const ratio = w / b;
    this.showBanner(ratio >= 1 ? 'YOU OUTWEIGH HIM!' : ratio > 0.75 ? 'CLOSE MATCH - MASH!' : 'TOO LIGHT - MASH HARD!', ratio >= 1 ? 'combo' : 'boss');
    setTimeout(() => {
      if (this.game.fin && this.game.fin.phase !== 'win' && this.game.fin.phase !== 'lose') this.showBanner('MASH!', 'boss');
    }, 1500);
  }

  bossMeter(p) {
    $('#boss-knob').style.left = ((p + 1) / 2) * 100 + '%';
  }

  bossTapFx() {
    const t = $('#tap-btn');
    t.classList.remove('hit');
    void t.offsetWidth;
    t.classList.add('hit');
  }

  bossEnd(win) {
    $('#boss-ui').classList.add('hidden');
    this.showBanner(win ? 'SPLASH! YOU WIN!' : 'WIPEOUT!', win ? 'combo' : 'boss');
  }

  // ====================================================================== HOME
  buildHome() {
    const home = el(`
      <div id="home" class="hidden">
        <div class="home-top">
          <button class="btn-icon" data-act="settings" aria-label="Settings">${ICON.gear}</button>
          <div class="top-right">
            <div class="key-pill" id="home-keys"></div>
            <div class="coin-pill big" id="home-coins"><img src="${this.coinImg}" alt=""><b>0</b></div>
          </div>
        </div>
        <div class="logo" aria-label="Belly Blitz"><span class="l1">BELLY</span><span class="l2">BLITZ</span></div>
        <div class="level-card" id="level-card"></div>
        <div class="side side-left" id="side-left"></div>
        <div class="side side-right" id="side-right"></div>
        <div class="play-zone">
          <button class="btn btn-play" id="play-btn"><span>PLAY</span></button>
          <button class="nonstop" id="nonstop-btn"><i></i><span>NONSTOP</span></button>
        </div>
        <div class="start-hint" id="start-hint"><span class="hint-text"></span></div>
        <div class="upgrades" id="upgrades"></div>
        <div class="countdown hidden" id="countdown"><div class="cd-card"><small id="cd-title"></small><b id="cd-num">3</b><button class="btn btn-ghost small" id="cd-stop">STAY IN MENU</button></div></div>
      </div>`);
    this.root.appendChild(home);
    this.homeEl = home;
    $('[data-act=settings]', home).addEventListener('click', () => {
      Audio.play('click');
      this.cancelCountdown();
      this.autoNext = false;
      this.openSettings();
    });
    $('#play-btn', home).addEventListener('click', () => {
      Audio.play('click');
      this.cancelCountdown();
      this.requestStart();
    });
    $('#nonstop-btn', home).addEventListener('click', () => {
      Save.data.nonstop = !Save.data.nonstop;
      Save.save();
      Audio.play('click');
      this.renderNonstop();
      this.toast(Save.data.nonstop ? 'NONSTOP ON: levels chain automatically' : 'NONSTOP OFF', false);
    });
    $('#cd-stop', home).addEventListener('click', () => {
      Audio.play('back');
      this.autoNext = false;
      this.cancelCountdown();
    });
  }

  renderNonstop() {
    $('#nonstop-btn').classList.toggle('on', !!Save.data.nonstop);
  }

  keysHtml(n) {
    return [0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}">${KEY_SVG}</i>`).join('');
  }

  keyPickup(n) {
    const k = $('#hud-keys');
    k.innerHTML = this.keysHtml(n);
    k.classList.remove('bump');
    void k.offsetWidth;
    k.classList.add('bump');
    this.showBanner(n >= 3 ? 'KEY ROOM UNLOCKED!' : 'KEY!', 'power');
  }

  // ---- what is coming up: next 6 levels as a little road
  roadHtml(lvl) {
    const d = Save.data;
    let html = '';
    const chestIn = Math.max(1, Math.ceil((100 - d.gift) / 34));
    for (let i = 0; i < 6; i++) {
      const L = lvl + i;
      let ic = '';
      let cls = '';
      if (L % 5 === 0) {
        ic = ICON.boss;
        cls = 'boss';
      } else if (worldIndexOf(L) > worldIndexOf(L - 1)) {
        ic = ICON.star;
        cls = 'world';
      } else if (i + 1 === chestIn) {
        ic = `<img src="${this.chestImg.gold}" alt="">`;
        cls = 'chest';
      }
      html += `<div class="rd ${i === 0 ? 'now' : ''} ${cls}"><b>${L}</b>${ic ? `<span>${ic}</span>` : ''}</div>`;
      if (i < 5) html += '<i class="rd-line"></i>';
    }
    return `<div class="road">${html}</div>`;
  }

  // cheapest thing the player can buy right now (keeps a goal in sight)
  bestBuy() {
    const d = Save.data;
    const opts = [];
    HATS.forEach((h) => h.id !== 'none' && !d.hats.includes(h.id) && opts.push({ kind: 'hat', id: h.id, name: h.name, price: h.price }));
    DYES.forEach((x) => x.id !== 'none' && !d.dyes.includes(x.id) && opts.push({ kind: 'dye', id: x.id, name: x.name + ' outfit', price: x.price }));
    SKINS.forEach((x) => x.unlock === 'coins' && !d.owned.includes(x.id) && opts.push({ kind: 'skin', name: x.name, price: x.price, skin: x }));
    opts.sort((a, b) => a.price - b.price);
    const can = opts.filter((o) => o.price <= d.coins);
    return { can: can.length, cheapest: opts.find((o) => o.price > d.coins) || null, top: can[can.length - 1] || null };
  }

  onLevelLoaded(spec) {
    this.spec = spec;
    this.last = {};
    $('#hud-lvl').textContent = spec.level;
    $('.prog-wrap').classList.remove('done');
    $('#hud-goal').classList.remove('done');
    $('#scale-read').classList.add('hidden');
    $('#boss-ui').classList.add('hidden');
    const g = GOALS[spec.goal.type];
    const title = g.title.replace('{t}', spec.goal.target);
    const icon = g.icon === 'burger' || g.icon === 'broccoli' ? `<img src="${this.foodImg[g.icon]}" alt="">` : ICON[g.icon];
    const sub = spec.goal.type === 'smash' ? 'EAT JUNK FOOD' : spec.goal.type === 'squeeze' ? 'EAT VEGGIES' : spec.goal.type === 'scale' ? '' : 'KEEP EATING!';
    const goal = $('#hud-goal');
    goal.className = 'goal-chip g-' + spec.goal.type;
    goal.innerHTML = `<span class="goal-ic">${icon}</span><span class="goal-t">${title}</span><span class="goal-sub">${sub}</span>`;
    goal.style.setProperty('--gc', g.color);
    this.renderHome();
  }

  renderHome() {
    const d = Save.data;
    const spec = this.spec;
    this.hudEl.classList.add('hidden');
    this.homeEl.classList.remove('hidden');
    $('#home-coins b').textContent = fmt(d.coins);
    $('#home-keys').innerHTML = this.keysHtml(d.keys);
    const g = GOALS[spec.goal.type];
    const first = d.level === 1 && d.stats.levels === 0;
    const world = spec.theme;
    const icon = g.icon === 'burger' || g.icon === 'broccoli' ? `<img src="${this.foodImg[g.icon]}" alt="">` : ICON[g.icon];
    $('#level-card').innerHTML = `
      <div class="lc-top"><span class="lc-lvl">LEVEL ${spec.level}</span><span class="lc-world">${world.name}</span></div>
      <div class="lc-goal" style="--gc:${g.color}"><span class="goal-ic">${icon}</span><div><b>${g.title.replace('{t}', spec.goal.target)}</b><small>${g.sub.replace('{t}', spec.goal.target)}</small></div></div>
      ${first ? '' : this.roadHtml(spec.level)}`;
    const desktop = this.device === 'desktop';
    $('#start-hint .hint-text').innerHTML = desktop ? `or drag / use the arrow keys / ${this.keyA} ${this.keyD}` : 'or hold &amp; drag to run';
    this.homeEl.classList.toggle('first', first);
    this.renderNonstop();
    const showMeta = d.level >= 2 || d.stats.levels > 0;
    const showDaily = d.level >= 3;
    const left = $('#side-left');
    const right = $('#side-right');
    left.innerHTML = '';
    right.innerHTML = '';
    if (showMeta) {
      const bb = this.bestBuy();
      const shop = this.sideBtn('shop', ICON.shirt, 'Shop', bb.can > 0);
      if (bb.can > 0) shop.appendChild(el(`<span class="can-buy">${bb.can} TO BUY!</span>`));
      left.appendChild(shop);
      const tgt = bb.cheapest;
      if (tgt) {
        const pct = Math.min(100, (d.coins / tgt.price) * 100);
        const img = tgt.skin ? skinThumb(lookFor(tgt.skin.id), 96) : tgt.kind === 'hat' ? skinThumb(lookFor(d.skin, tgt.id, d.dye), 96, 55, 'head') : skinThumb(lookFor(d.skin, d.hat, tgt.id), 96);
        left.appendChild(el(`<div class="next-unlock"><img src="${img}" alt=""><div><small>NEXT: ${tgt.name}</small><i><em style="width:${pct}%"></em></i><b>${fmt(d.coins)}/${fmt(tgt.price)}</b></div></div>`));
      }
      left.appendChild(this.sideBtn('chests', `<img src="${this.chestImg.wood}" alt="">`, this.freeChestReady() ? 'Free Chest' : 'Chests', this.freeChestReady()));
      right.appendChild(this.giftWidget());
    }
    if (showDaily) {
      left.appendChild(this.sideBtn('missions', ICON.target, 'Missions', this.missionBadge()));
      right.prepend(this.sideBtn('wheel', ICON.wheel, this.wheelReady() ? 'Free Spin' : this.wheelTimer(), this.wheelReady()));
      right.prepend(this.sideBtn('daily', ICON.calendar, 'Daily', this.dailyReady()));
    }
    $$('[data-open]', this.homeEl).forEach((b) =>
      b.addEventListener('click', () => {
        Audio.play('click');
        this.cancelCountdown();
        this.autoNext = false;
        const k = b.dataset.open;
        if (k === 'shop') this.openShop('runners');
        if (k === 'chests') this.openShop('chests');
        if (k === 'missions') this.openMissions();
        if (k === 'wheel') this.openWheel();
        if (k === 'daily') this.openDaily();
      })
    );
    this.renderUpgrades(showMeta);
    this.homePopups().then(() => this.maybeAutoStart());
    clearInterval(this.homeTimer);
    this.homeTimer = setInterval(() => {
      const w = $('[data-open=wheel] .sb-label', this.homeEl);
      if (w) w.textContent = this.wheelReady() ? 'Free Spin' : this.wheelTimer();
    }, 1000);
  }

  // NONSTOP: chain straight into the next level after a short countdown
  maybeAutoStart() {
    if (!this.autoNext || !Save.data.nonstop) return;
    if (this.game.state !== 'home') return;
    // an automatic popup (daily treat, new feature, new world) is open: continue once it closes
    if (this.modalOpen()) return;
    this.autoNext = false;
    const cd = $('#countdown');
    cd.classList.remove('hidden');
    const g = GOALS[this.spec.goal.type];
    $('#cd-title').textContent = `LEVEL ${this.spec.level} · ${g.title.replace('{t}', this.spec.goal.target)}`;
    const SECS = 5; // NONSTOP: seconds before the next level starts on its own
    let n = SECS;
    $('#cd-num').textContent = n;
    Audio.play('tick', 4);
    clearInterval(this.cdTimer);
    this.cdTimer = setInterval(() => {
      if (this.modalOpen() || this.game.state !== 'home') return this.cancelCountdown();
      n--;
      if (n <= 0) {
        this.cancelCountdown();
        this.requestStart();
        return;
      }
      $('#cd-num').textContent = n;
      const b = $('#cd-num');
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
      Audio.play('tick', 4 + (SECS - n) * 2);
    }, 1000);
  }

  cancelCountdown() {
    clearInterval(this.cdTimer);
    const cd = $('#countdown');
    if (cd) cd.classList.add('hidden');
  }

  async homePopups() {
    const d = Save.data;
    const lvl = this.spec.level;
    const wi = worldIndexOf(lvl);
    if (wi > d.worldsSeen) {
      d.worldsSeen = wi;
      Save.save();
      await this.showWorld(worldOf(lvl), wi);
    }
    const f = FEATURES.find((x) => x.level === lvl && !d.featuresSeen.includes(x.id));
    if (f) {
      d.featuresSeen.push(f.id);
      Save.save();
      await this.showFeature(f);
    }
    if (lvl >= 3 && this.dailyReady() && this.dailyShownFor !== todayKey() && this.game.state === 'home') {
      this.dailyShownFor = todayKey();
      this.openDaily();
    }
  }

  sideBtn(key, icon, label, badge) {
    return el(`<button class="side-btn" data-open="${key}"><span class="sb-ic">${icon}</span><span class="sb-label">${label}</span>${badge ? '<i class="dot"></i>' : ''}</button>`);
  }

  giftWidget() {
    const d = Save.data;
    const lv = Math.min(3, Math.round(d.gift / 34));
    return el(`<div class="gift-w"><span class="sb-ic"><img src="${this.chestImg.silver}" alt=""></span><div class="gift-bar"><em style="width:${d.gift}%"></em></div><small>LEVEL CHEST ${lv}/3</small></div>`);
  }

  renderUpgrades(show) {
    const box = $('#upgrades');
    box.innerHTML = '';
    if (!show) return;
    const d = Save.data;
    UPGRADES.forEach((u) => {
      const lvl = d.upgrades[u.id];
      const max = lvl >= u.max;
      const cost = upgradeCost(u, lvl);
      const can = !max && d.coins >= cost;
      const img = u.icon === 'coin' ? this.coinImg : this.foodImg[u.icon];
      const card = el(`
        <button class="up-card ${can ? 'can' : ''} ${max ? 'max' : ''}" data-up="${u.id}">
          <span class="up-lvl">LV ${lvl + 1}</span>
          <img src="${img}" alt="">
          <b>${u.name}</b>
          <span class="up-cost">${max ? 'MAX' : `<img src="${this.coinImg}" alt="">${fmt(cost)}`}</span>
        </button>`);
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        if (max) return;
        if (d.coins < cost) {
          Audio.play('back');
          card.classList.remove('nope');
          void card.offsetWidth;
          card.classList.add('nope');
          return;
        }
        d.coins -= cost;
        d.upgrades[u.id]++;
        Save.save();
        Audio.play('buy');
        this.renderHome();
        const nc = $(`[data-up=${u.id}]`);
        if (nc) nc.classList.add('bought');
      });
      box.appendChild(card);
    });
  }

  nextSkinGoal() {
    const d = Save.data;
    return SKINS.filter((s) => s.unlock === 'coins' && !d.owned.includes(s.id)).sort((a, b) => a.price - b.price)[0];
  }
  skinBadge() {
    const d = Save.data;
    return SKINS.some((s) => s.unlock === 'coins' && !d.owned.includes(s.id) && d.coins >= s.price);
  }

  requestStart() {
    if (this.game.state !== 'home' || this.modalOpen()) return;
    this.autoNext = false;
    this.cancelCountdown();
    $('#hud-keys').innerHTML = this.keysHtml(Save.data.keys);
    Audio.unlock();
    Audio.startPending();
    this.homeEl.classList.add('hidden');
    this.hudEl.classList.remove('hidden');
    clearInterval(this.homeTimer);
    const g = GOALS[this.spec.goal.type];
    this.showBanner(g.title.replace('{t}', this.spec.goal.target), 'goal');
    this.game.startRun();
  }

  // =================================================================== MODALS
  modalOpen() {
    return this.modals.length > 0;
  }

  openModal(html, { cls = '', onClose = null, dismiss = true } = {}) {
    const m = el(`<div class="modal ${cls}"><div class="modal-card">${html}</div></div>`);
    $('#modals').appendChild(m);
    const entry = { m, onClose };
    this.modals.push(entry);
    requestAnimationFrame(() => m.classList.add('open'));
    const close = () => this.closeModal(entry);
    $$('[data-close]', m).forEach((b) =>
      b.addEventListener('click', () => {
        Audio.play('back');
        close();
      })
    );
    if (dismiss)
      m.addEventListener('pointerdown', (e) => {
        if (e.target === m) {
          Audio.play('back');
          close();
        }
      });
    return { m, close };
  }

  closeModal(entry) {
    const i = this.modals.indexOf(entry);
    if (i < 0) return;
    this.modals.splice(i, 1);
    entry.m.classList.remove('open');
    entry.m.classList.add('closing');
    setTimeout(() => entry.m.remove(), 220);
    entry.onClose && entry.onClose();
    if (this.autoNext && !this.modals.length) setTimeout(() => this.maybeAutoStart(), 250);
  }

  closeAll() {
    [...this.modals].forEach((e) => this.closeModal(e));
  }

  header(title, color = '#ff5fa2') {
    return `<div class="ribbon" style="--rc:${color}"><span>${title}</span></div><button class="btn-icon close-x" data-close aria-label="Close">${ICON.close}</button>`;
  }

  // ---------------------------------------------------------------- pause
  openPause(silent = false) {
    if (this.game.state !== 'run' && this.game.state !== 'finish') return;
    if (this.modals.some((m) => m.pause)) return;
    this.game.pause(silent);
    const st = Save.data.settings;
    const { m, close } = this.openModal(
      `${this.header('PAUSED', '#b69cff')}
      <div class="pause-body">
        <div class="toggles">${this.toggleHtml('music', ICON.music, 'Music', st.music)}${this.toggleHtml('sfx', ICON.sound, 'Sounds', st.sfx)}</div>
        <button class="btn btn-green btn-xl" data-act="resume">${ICON.play}<span>RESUME</span></button>
        <div class="row2">
          <button class="btn btn-yellow" data-act="restart">${ICON.retry}<span>RESTART</span></button>
          <button class="btn btn-pink" data-act="home">${ICON.home}<span>HOME</span></button>
        </div>
      </div>`,
      { cls: 'pause', dismiss: false, onClose: () => this.game.resume() }
    );
    this.modals[this.modals.length - 1].pause = true;
    this.bindToggles(m);
    $('[data-act=resume]', m).addEventListener('click', () => {
      Audio.play('click');
      close();
    });
    const leave = () => {
      Audio.play('click');
      this.modals = this.modals.filter((x) => x.m !== m);
      m.remove();
      this.game.paused = false;
      this.game.state = 'home';
      SDK.gameplayStop();
      this.game.ui.setFever(false);
      this.game.loadLevel(Save.data.level);
    };
    $('[data-act=restart]', m).addEventListener('click', leave);
    $('[data-act=home]', m).addEventListener('click', leave);
  }

  togglePause() {
    const p = this.modals.find((m) => m.pause);
    if (p) this.closeModal(p);
    else this.openPause();
  }

  toggleHtml(key, icon, label, on) {
    return `<button class="toggle ${on ? 'on' : ''}" data-toggle="${key}"><span class="t-ic">${icon}</span><span>${label}</span><i></i></button>`;
  }

  bindToggles(m) {
    $$('[data-toggle]', m).forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.toggle;
        const st = Save.data.settings;
        st[k] = !st[k];
        b.classList.toggle('on', st[k]);
        Save.save();
        Audio.setPrefs(st.music, st.sfx, st.vibration);
        Audio.play('click');
        if (k === 'vibration' && st[k]) Audio.vibrate(40);
      })
    );
  }

  // ---------------------------------------------------------------- settings
  openSettings() {
    const st = Save.data.settings;
    const q = st.quality;
    const mobile = this.device !== 'desktop';
    const { m } = this.openModal(
      `${this.header('SETTINGS', '#5ac8fa')}
      <div class="settings-body">
        <div class="toggles">${this.toggleHtml('music', ICON.music, 'Music', st.music)}${this.toggleHtml('sfx', ICON.sound, 'Sounds', st.sfx)}${mobile ? this.toggleHtml('vibration', ICON.vibe, 'Vibration', st.vibration) : ''}</div>
        <div class="seg-label">GRAPHICS</div>
        <div class="seg">${['auto', 'high', 'low'].map((k) => `<button data-q="${k}" class="${q === k ? 'on' : ''}">${k.toUpperCase()}</button>`).join('')}</div>
        <div class="controls-help">
          <b>HOW TO PLAY</b>
          <p>${this.device === 'desktop' ? `Click &amp; drag, or use the <kbd>Left</kbd><kbd>Right</kbd> arrow keys / <kbd>${this.keyA}</kbd><kbd>${this.keyD}</kbd> to steer. <kbd>Space</kbd> starts a run and mashes in boss fights. <kbd>P</kbd> pauses.` : 'Hold &amp; drag to steer. Tap fast to win boss fights.'}</p>
          <p>Junk food makes you bigger, veggies make you slimmer. Match the goal of each level!</p>
        </div>
        <button class="btn btn-ghost small" data-act="reset">Reset progress</button>
        <p class="credits">Belly Blitz v1.0 · Fonts: Lilita One &amp; Fredoka (OFL) · All sound synthesized in-game</p>
      </div>`,
      { cls: 'settings' }
    );
    this.bindToggles(m);
    $$('[data-q]', m).forEach((b) =>
      b.addEventListener('click', () => {
        Audio.play('click');
        $$('[data-q]', m).forEach((x) => x.classList.toggle('on', x === b));
        this.game.setQuality(b.dataset.q);
      })
    );
    const rb = $('[data-act=reset]', m);
    rb.addEventListener('click', () => {
      if (!rb.classList.contains('confirm')) {
        rb.classList.add('confirm');
        rb.textContent = 'Tap again to erase everything';
        Audio.play('back');
        return;
      }
      Save.reset();
      this.closeAll();
      this.game.setSkin(Save.data.skin);
      this.game.loadLevel(1);
    });
  }

  // ---------------------------------------------------------------- shop
  freeChestReady() {
    return Date.now() - (Save.data.freeChest || 0) >= FREE_CHEST_MS;
  }

  openWardrobe() {
    this.openShop('runners');
  }

  openShop(tab = 'runners') {
    const d = Save.data;
    const { m, close } = this.openModal(
      `${this.header('SHOP', '#ff5fa2')}
       <div class="wardrobe-coins coin-pill"><img src="${this.coinImg}" alt=""><b id="shop-coins">${fmt(d.coins)}</b></div>
       <div class="tabs">${[
         ['runners', 'Runners'],
         ['hats', 'Hats'],
         ['colors', 'Colors'],
         ['chests', 'Chests'],
       ]
         .map(([k, n]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${n}${k === 'chests' && this.freeChestReady() ? '<i class="dot"></i>' : ''}</button>`)
         .join('')}</div>
       <div class="skin-grid" id="shop-grid"></div>`,
      { cls: 'drawer wardrobe', onClose: () => this.game.setSkin(Save.data.skin) }
    );
    this.shopModal = { m, close };
    $$('[data-tab]', m).forEach((b) =>
      b.addEventListener('click', () => {
        Audio.play('click');
        $$('[data-tab]', m).forEach((x) => x.classList.toggle('on', x === b));
        this.renderShopTab(b.dataset.tab);
      })
    );
    this.renderShopTab(tab);
  }

  renderShopTab(tab) {
    const d = Save.data;
    if (!this.shopModal) return;
    const grid = $('#shop-grid', this.shopModal.m);
    if (!grid) return;
    $('#shop-coins', this.shopModal.m).textContent = fmt(d.coins);
    grid.className = 'skin-grid tab-' + tab;
    const coinTag = (price, can) => `<span class="tag price ${can ? 'can' : ''}"><img src="${this.coinImg}" alt="">${fmt(price)}</span>`;
    let html = '';
    if (tab === 'runners') {
      html = SKINS.map((s) => {
        const owned = d.owned.includes(s.id);
        const eq = d.skin === s.id;
        let tag;
        if (eq) tag = '<span class="tag eq">EQUIPPED</span>';
        else if (owned) tag = '<span class="tag own">OWNED</span>';
        else if (s.unlock === 'coins') tag = coinTag(s.price, d.coins >= s.price);
        else if (s.unlock === 'boss') tag = `<span class="tag lock">${ICON.lock}LV ${s.bossLevel} BOSS</span>`;
        else if (s.unlock === 'daily') tag = `<span class="tag lock">${ICON.lock}DAY 7</span>`;
        else tag = `<span class="tag lock">${ICON.lock}CHESTS</span>`;
        return `<button class="skin-card ${eq ? 'eq' : ''} ${owned ? 'owned' : 'locked'}" data-id="${s.id}"><img src="${skinThumb(lookFor(s.id), 192)}" alt=""><b>${s.name}</b>${tag}</button>`;
      }).join('');
    } else if (tab === 'hats') {
      html = HATS.map((h) => {
        const owned = d.hats.includes(h.id);
        const eq = d.hat === h.id;
        const tag = eq ? '<span class="tag eq">ON</span>' : owned ? '<span class="tag own">OWNED</span>' : coinTag(h.price, d.coins >= h.price);
        return `<button class="skin-card ${eq ? 'eq' : ''} ${owned ? 'owned' : 'locked'}" data-id="${h.id}"><img src="${skinThumb(lookFor(d.skin, h.id, d.dye), 160, 55, 'head')}" alt=""><b>${h.name}</b>${tag}</button>`;
      }).join('');
    } else if (tab === 'colors') {
      const base = SKINS.find((s) => s.id === d.skin) || SKINS[0];
      html = DYES.map((x) => {
        const owned = d.dyes.includes(x.id);
        const eq = d.dye === x.id;
        const tag = eq ? '<span class="tag eq">ON</span>' : owned ? '<span class="tag own">OWNED</span>' : coinTag(x.price, d.coins >= x.price);
        const a = x.top || base.top;
        const b = x.bottom || base.bottom;
        return `<button class="skin-card dye ${eq ? 'eq' : ''} ${owned ? 'owned' : 'locked'}" data-id="${x.id}"><span class="swatch" style="--a:${a};--b:${b}"><i></i></span><b>${x.name}</b>${tag}</button>`;
      }).join('');
    } else if (tab === 'chests') {
      const free = this.freeChestReady();
      const left = Math.max(0, FREE_CHEST_MS - (Date.now() - (d.freeChest || 0)));
      html =
        `<button class="chest-card free ${free ? 'ready' : ''}" data-chest="wood" data-free="1"><img src="${this.chestImg.wood}" alt=""><b>FREE CHEST</b><span class="tag ${free ? 'eq' : 'lock'}">${free ? 'OPEN NOW!' : 'in ' + Math.ceil(left / 60000) + ' min'}</span></button>` +
        ['wood', 'silver', 'gold']
          .map((t) => {
            const c = CHESTS[t];
            const can = d.coins >= c.price;
            return `<button class="chest-card" data-chest="${t}"><img src="${this.chestImg[t]}" alt=""><b>${c.name}</b><small>${c.coins[0]}-${c.coins[1]} coins${c.itemChance >= 1 ? ' + 2 items' : c.items > 1 ? ' + items' : ' + maybe an item'}${c.skinChance ? ' · runner chance!' : ''}</small>${coinTag(c.price, can)}</button>`;
          })
          .join('');
    }
    grid.innerHTML = html;
    $$('[data-id]', grid).forEach((b) => b.addEventListener('click', () => this.shopTap(tab, b.dataset.id, b)));
    $$('[data-chest]', grid).forEach((b) =>
      b.addEventListener('click', async () => {
        const t = b.dataset.chest;
        if (b.dataset.free) {
          if (!this.freeChestReady()) return this.nope(b);
          d.freeChest = Date.now();
        } else {
          if (d.coins < CHESTS[t].price) return this.nope(b);
          d.coins -= CHESTS[t].price;
        }
        Save.save(true);
        Audio.play('buy');
        await this.openChest(t);
        this.renderShopTab('chests');
        this.renderHome();
      })
    );
  }

  nope(b) {
    Audio.play('back');
    b.classList.remove('nope');
    void b.offsetWidth;
    b.classList.add('nope');
  }

  shopTap(tab, id, b) {
    const d = Save.data;
    if (tab === 'runners') {
      const s = SKINS.find((x) => x.id === id);
      if (d.owned.includes(id)) {
        d.skin = id;
        Audio.play('pop');
      } else if (s.unlock === 'coins' && d.coins >= s.price) {
        d.coins -= s.price;
        d.owned.push(id);
        d.skin = id;
        Audio.play('buy');
        SDK.happytime();
      } else {
        this.nope(b);
        this.game.setSkin(id);
        return;
      }
      this.game.setSkin(d.skin);
    } else if (tab === 'hats') {
      const h = HATS.find((x) => x.id === id);
      if (d.hats.includes(id)) {
        d.hat = id;
        Audio.play('pop');
      } else if (d.coins >= h.price) {
        d.coins -= h.price;
        d.hats.push(id);
        d.hat = id;
        Audio.play('buy');
      } else {
        this.nope(b);
        this.game.setSkin(d.skin, id, d.dye);
        return;
      }
      this.game.setSkin(d.skin);
    } else if (tab === 'colors') {
      const x = DYES.find((y) => y.id === id);
      if (d.dyes.includes(id)) {
        d.dye = id;
        Audio.play('pop');
      } else if (d.coins >= x.price) {
        d.coins -= x.price;
        d.dyes.push(id);
        d.dye = id;
        Audio.play('buy');
      } else {
        this.nope(b);
        this.game.setSkin(d.skin, d.hat, id);
        return;
      }
      this.game.setSkin(d.skin);
    }
    Save.save(true);
    this.renderShopTab(tab);
    $('#home-coins b').textContent = fmt(d.coins);
  }

  // ---------------------------------------------------------------- chests
  rollChest(type) {
    const d = Save.data;
    const c = CHESTS[type];
    const R = Math.random;
    const out = [];
    const coins = Math.round((c.coins[0] + R() * (c.coins[1] - c.coins[0])) * (1 + Math.min(1.5, d.level * 0.02)) / 5) * 5;
    out.push({ kind: 'coins', amount: coins });
    for (let i = 0; i < c.items; i++) {
      if (R() > c.itemChance) continue;
      const skins = SKINS.filter((s) => s.unlock === 'chest' && !d.owned.includes(s.id) && !out.some((o) => o.id === s.id));
      if (skins.length && R() < c.skinChance) {
        out.push({ kind: 'skin', id: skins[0].id, name: skins[0].name });
        continue;
      }
      const pool = [];
      HATS.forEach((h) => h.id !== 'none' && !d.hats.includes(h.id) && !out.some((o) => o.id === h.id) && pool.push({ kind: 'hat', id: h.id, name: h.name, w: 3000 / h.price }));
      DYES.forEach((x) => x.id !== 'none' && !d.dyes.includes(x.id) && !out.some((o) => o.id === x.id) && pool.push({ kind: 'dye', id: x.id, name: x.name + ' outfit', w: 2000 / x.price }));
      if (!pool.length) {
        out.push({ kind: 'coins', amount: Math.round(coins * 0.6) });
        continue;
      }
      let r = R() * pool.reduce((a, b) => a + b.w, 0);
      let pick = pool[0];
      for (const p of pool) {
        r -= p.w;
        if (r <= 0) {
          pick = p;
          break;
        }
      }
      out.push(pick);
    }
    return out;
  }

  grant(items) {
    const d = Save.data;
    for (const it of items) {
      if (it.kind === 'coins') d.coins += it.amount;
      if (it.kind === 'hat' && !d.hats.includes(it.id)) d.hats.push(it.id);
      if (it.kind === 'dye' && !d.dyes.includes(it.id)) d.dyes.push(it.id);
      if (it.kind === 'skin' && !d.owned.includes(it.id)) d.owned.push(it.id);
    }
    d.chestsOpened = (d.chestsOpened || 0) + 1;
    Save.save(true);
  }

  rewardCard(it) {
    const d = Save.data;
    if (it.kind === 'coins') return `<div class="rw coins"><img src="${this.coinImg}" alt=""><b>+${fmt(it.amount)}</b><small>COINS</small></div>`;
    if (it.kind === 'hat') return `<div class="rw item"><img src="${skinThumb(lookFor(d.skin, it.id, d.dye), 128, 55, 'head')}" alt=""><b>${it.name}</b><small>NEW HAT</small></div>`;
    if (it.kind === 'dye') {
      const x = DYES.find((y) => y.id === it.id);
      return `<div class="rw item"><span class="swatch" style="--a:${x.top};--b:${x.bottom}"><i></i></span><b>${it.name}</b><small>NEW COLOR</small></div>`;
    }
    return `<div class="rw item skin"><img src="${skinThumb(lookFor(it.id), 128)}" alt=""><b>${it.name}</b><small>NEW RUNNER!</small></div>`;
  }

  openChest(type, title = null) {
    return new Promise((resolve) => {
      const items = this.rollChest(type);
      const c = CHESTS[type];
      const { m, close } = this.openModal(
        `<div class="new-tag">${title || c.name.toUpperCase()}</div>
         <div class="chest-stage"><div class="rays"></div><img class="chest-img" src="${this.chestImg[type]}" alt=""></div>
         <div class="rewards"></div>
         <p class="gift-p">Tap to open!</p>
         <button class="btn btn-pink btn-xl" data-act="open">OPEN</button>`,
        { cls: 'gift chest-modal', dismiss: false, onClose: resolve }
      );
      const btn = $('[data-act=open]', m);
      const img = $('.chest-img', m);
      let opened = false;
      const go = async () => {
        if (opened) {
          close();
          return;
        }
        opened = true;
        btn.disabled = true;
        img.classList.add('shake');
        Audio.play('whoosh');
        await sleep(850);
        img.classList.remove('shake');
        img.src = this.chestOpenImg[type];
        img.classList.add('burst');
        $('.rays', m).classList.add('on');
        Audio.play('gift');
        Audio.vibrate(60);
        this.grant(items);
        const rw = $('.rewards', m);
        items.forEach((it, i) => {
          setTimeout(() => {
            rw.insertAdjacentHTML('beforeend', this.rewardCard(it));
            Audio.play(it.kind === 'coins' ? 'buy' : 'star', i);
            if (it.kind === 'skin') SDK.happytime();
          }, 250 + i * 320);
        });
        $('.gift-p', m).textContent = items.some((x) => x.kind !== 'coins') ? 'New stuff! Equip it in the Shop.' : 'Coins added!';
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = 'COLLECT';
        }, 300 + items.length * 320);
      };
      btn.addEventListener('click', go);
      img.addEventListener('click', () => !opened && go());
    });
  }

  // 3 keys -> pick 3 of 9 chests
  openKeyRoom() {
    return new Promise((resolve) => {
      const d = Save.data;
      const prizes = [];
      for (let i = 0; i < 9; i++) prizes.push(this.rollChest('key').slice(0, 2));
      // one guaranteed "best prize": an item (or big coins if all owned)
      const big = this.rollChest('gold').find((x) => x.kind !== 'coins') || { kind: 'coins', amount: 600 + d.level * 10 };
      const bestIdx = Math.floor(Math.random() * 9);
      prizes[bestIdx] = [big];
      let keys = 3;
      const { m, close } = this.openModal(
        `${this.header('KEY ROOM', '#9b5cff')}
         <p class="sub">Use your 3 keys to open 3 chests. One hides the BEST PRIZE!</p>
         <div class="best"><small>BEST PRIZE</small>${this.rewardCard(big)}</div>
         <div class="key-left" id="kr-keys">${this.keysHtml(3)}</div>
         <div class="kr-grid">${prizes.map((_, i) => `<button class="kr-chest" data-i="${i}"><img src="${this.chestImg.key}" alt=""></button>`).join('')}</div>
         <button class="btn btn-green btn-xl hidden" data-act="done">COLLECT ALL</button>`,
        { cls: 'keyroom', dismiss: false, onClose: resolve }
      );
      d.keys = 0;
      Save.save(true);
      const won = [];
      $$('.kr-chest', m).forEach((b) =>
        b.addEventListener('click', () => {
          if (keys <= 0 || b.classList.contains('open')) return;
          keys--;
          const items = prizes[+b.dataset.i];
          won.push(...items);
          b.classList.add('open');
          b.innerHTML = `<img src="${this.chestOpenImg.key}" alt="">${items.map((it) => this.rewardCard(it)).join('')}`;
          if (+b.dataset.i === bestIdx) {
            b.classList.add('jackpot');
            Audio.play('win');
            SDK.happytime();
          } else Audio.play('gift');
          $('#kr-keys', m).innerHTML = this.keysHtml(keys);
          if (keys === 0) {
            this.grant(won);
            // reveal the rest
            setTimeout(() => {
              $$('.kr-chest:not(.open)', m).forEach((x) => {
                const it = prizes[+x.dataset.i];
                x.classList.add('missed');
                x.innerHTML = `<img src="${this.chestOpenImg.key}" alt="">${it.map((y) => this.rewardCard(y)).join('')}`;
              });
              $('[data-act=done]', m).classList.remove('hidden');
            }, 700);
          }
        })
      );
      $('[data-act=done]', m).addEventListener('click', () => {
        Audio.play('click');
        close();
      });
    });
  }

  // ---------------------------------------------------------------- daily
  dailyReady() {
    return Save.data.daily.lastDay !== todayKey();
  }

  openDaily() {
    const d = Save.data;
    const today = todayKey();
    let streak = d.daily.streak;
    const ready = this.dailyReady();
    if (ready && d.daily.lastDay && dayDiff(d.daily.lastDay, today) > 1) streak = 0; // missed a day
    const idx = ready ? streak % 7 : (streak - 1) % 7;
    const tiles = DAILY_REWARDS.map((r, i) => {
      const state = i < idx || (!ready && i === idx) ? 'got' : i === idx ? 'now' : 'later';
      const label = r.skin && !d.owned.includes(r.skin) ? `<img class="dskin" src="${skinThumb(SKINS.find((s) => s.id === r.skin), 128)}" alt=""><small>SKIN!</small>` : `<img src="${this.coinImg}" alt=""><small>${fmt(r.coins)}</small>`;
      return `<div class="day ${state} ${i === 6 ? 'd7' : ''}"><span>DAY ${i + 1}</span>${label}${state === 'got' ? `<i class="ck">${ICON.check}</i>` : ''}</div>`;
    }).join('');
    const { m, close } = this.openModal(
      `${this.header('DAILY TREATS', '#ff8c42')}
       <p class="sub">Come back every day - day 7 unlocks a golden skin!</p>
       <div class="days">${tiles}</div>
       ${ready ? `<button class="btn btn-green btn-xl" data-act="claim">CLAIM!</button>` : `<div class="come-back">Next treat in <b id="daily-t"></b></div>`}`,
      { cls: 'daily' }
    );
    if (!ready) {
      const t = $('#daily-t', m);
      const tick = () => {
        const n = new Date();
        const mid = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
        const s = Math.max(0, Math.floor((mid - n) / 1000));
        t.textContent = `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
      };
      tick();
      const iv = setInterval(() => (document.body.contains(t) ? tick() : clearInterval(iv)), 1000);
      return;
    }
    $('[data-act=claim]', m).addEventListener('click', async () => {
      const r = DAILY_REWARDS[idx];
      d.daily.streak = streak + 1;
      d.daily.lastDay = today;
      let msg;
      if (r.skin && !d.owned.includes(r.skin)) {
        d.owned.push(r.skin);
        msg = 'GOLDEN SKIN UNLOCKED!';
        SDK.happytime();
      } else {
        d.coins += r.coins;
        msg = `+${fmt(r.coins)} COINS`;
      }
      Save.save(true);
      Audio.play('gift');
      close();
      this.toast(msg);
      this.renderHome();
    });
  }

  // ---------------------------------------------------------------- wheel
  wheelReady() {
    return Date.now() - Save.data.wheel.last >= WHEEL_COOLDOWN_MS;
  }
  wheelTimer() {
    const s = Math.max(0, Math.ceil((WHEEL_COOLDOWN_MS - (Date.now() - Save.data.wheel.last)) / 1000));
    const h = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return h > 0 ? `${h}h ${String(mm).padStart(2, '0')}m` : `${mm}:${String(ss).padStart(2, '0')}`;
  }

  wheelSvg() {
    const n = WHEEL.length;
    let segs = '';
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 - Math.PI / n;
      const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - Math.PI / n;
      const x0 = 100 + Math.cos(a0) * 92;
      const y0 = 100 + Math.sin(a0) * 92;
      const x1 = 100 + Math.cos(a1) * 92;
      const y1 = 100 + Math.sin(a1) * 92;
      const am = (a0 + a1) / 2;
      const tx = 100 + Math.cos(am) * 62;
      const ty = 100 + Math.sin(am) * 62;
      const deg = (am * 180) / Math.PI + 90;
      segs += `<path d="M100 100 L${x0.toFixed(1)} ${y0.toFixed(1)} A92 92 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${WHEEL[i].color}" stroke="#2a1740" stroke-width="3"/>`;
      segs += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" transform="rotate(${deg.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})" text-anchor="middle" dominant-baseline="middle" class="wtxt">${WHEEL[i].coins}</text>`;
    }
    let bulbs = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      bulbs += `<circle cx="${(100 + Math.cos(a) * 97).toFixed(1)}" cy="${(100 + Math.sin(a) * 97).toFixed(1)}" r="3.2" class="bulb b${i % 2}"/>`;
    }
    return `<svg viewBox="0 0 200 200" class="wheel-svg"><circle cx="100" cy="100" r="99" fill="#2a1740"/><g class="wheel-rot">${segs}</g>${bulbs}<circle cx="100" cy="100" r="16" fill="#fff" stroke="#2a1740" stroke-width="4"/><circle cx="100" cy="100" r="7" fill="#ff5fa2"/></svg>`;
  }

  openWheel() {
    const ready = this.wheelReady();
    const { m, close } = this.openModal(
      `${this.header('LUCKY WHEEL', '#ffd23f')}
       <div class="wheel-box"><div class="pointer"></div>${this.wheelSvg()}</div>
       ${ready ? '<button class="btn btn-pink btn-xl" data-act="spin">SPIN!</button>' : `<div class="come-back">Next free spin in <b id="wheel-t">${this.wheelTimer()}</b></div>`}
       ${!ready && SDK.adsEnabled ? `<button class="btn btn-yellow" data-act="adspin">${ICON.ad}<span>SPIN AGAIN</span></button>` : ''}`,
      { cls: 'wheel' }
    );
    const rot = $('.wheel-rot', m);
    rot.style.transformOrigin = '100px 100px';
    if (!ready) {
      const t = $('#wheel-t', m);
      const iv = setInterval(() => (document.body.contains(t) ? (t.textContent = this.wheelTimer()) : clearInterval(iv)), 1000);
    }
    const spin = async (free) => {
      const total = WHEEL.reduce((a, b) => a + b.w, 0);
      let r = Math.random() * total;
      let idx = 0;
      for (; idx < WHEEL.length; idx++) {
        r -= WHEEL[idx].w;
        if (r <= 0) break;
      }
      idx = Math.min(idx, WHEEL.length - 1);
      if (free) Save.data.wheel.last = Date.now();
      Save.save(true);
      const btn = $('[data-act=spin]', m) || $('[data-act=adspin]', m);
      if (btn) btn.disabled = true;
      const segDeg = 360 / WHEEL.length;
      const final = 360 * 6 - idx * segDeg + (Math.random() - 0.5) * segDeg * 0.6;
      rot.style.transition = 'transform 4.2s cubic-bezier(.12,.75,.15,1)';
      rot.style.transform = `rotate(${final}deg)`;
      // tick sounds
      let lastSeg = -1;
      const t0 = performance.now();
      const tick = () => {
        const st = getComputedStyle(rot).transform;
        if (st && st !== 'none') {
          const v = st.split('(')[1].split(')')[0].split(',');
          const ang = (Math.atan2(+v[1], +v[0]) * 180) / Math.PI;
          const seg = Math.floor((ang + 360) / segDeg);
          if (seg !== lastSeg) {
            Audio.play('tick', 0);
            lastSeg = seg;
          }
        }
        if (performance.now() - t0 < 4300) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      await sleep(4400);
      const prize = WHEEL[idx];
      Save.data.coins += prize.coins;
      Save.save(true);
      Audio.play(prize.coins >= 500 ? 'win' : 'buy');
      if (prize.coins >= 1000) SDK.happytime();
      close();
      this.toast(`+${prize.coins} COINS!`);
      this.renderHome();
    };
    const sb = $('[data-act=spin]', m);
    if (sb) sb.addEventListener('click', () => spin(true));
    const ab = $('[data-act=adspin]', m);
    if (ab)
      ab.addEventListener('click', async () => {
        const ok = await this.rewarded();
        if (ok) spin(false);
      });
  }

  // ---------------------------------------------------------------- missions
  ensureMissions() {
    const d = Save.data;
    const day = todayKey();
    if (d.missions.day === day && d.missions.list.length) return;
    const R = rng(parseInt(day.replace(/-/g, ''), 10));
    const types = [...MISSION_TYPES];
    const list = [];
    while (list.length < 3) {
      const t = types.splice(Math.floor(R() * types.length), 1)[0];
      const scale = Math.min(1.6, 1 + d.level * 0.01);
      const n = Math.round((t.min + R() * (t.max - t.min)) * (t.single ? 1 : scale));
      list.push({ id: t.id, n, p: 0, done: false, claimed: false, reward: t.reward });
    }
    d.missions = { day, list, bonusClaimed: false };
    Save.save();
  }

  missionBadge() {
    return Save.data.missions.list.some((x) => x.p >= x.n && !x.claimed);
  }

  progressMissions(res) {
    this.ensureMissions();
    const L = Save.data.missions.list;
    L.forEach((m) => {
      if (m.claimed) return;
      if (m.id === 'junk') m.p += res.stats.junk;
      if (m.id === 'veg') m.p += res.stats.veg;
      if (m.id === 'coins') m.p += res.stats.coins;
      if (m.id === 'gates') m.p += res.stats.gates;
      if (m.id === 'walls') m.p += res.stats.walls;
      if (m.id === 'levels' && res.win) m.p += 1;
      if (m.id === 'mult' && res.mult >= m.n) m.p = m.n;
      if (m.id === 'perfect' && res.stars >= 3) m.p += 1;
      m.p = Math.min(m.p, m.n);
    });
  }

  openMissions() {
    this.ensureMissions();
    const d = Save.data;
    const L = d.missions.list;
    const rows = L.map((x, i) => {
      const t = MISSION_TYPES.find((k) => k.id === x.id);
      const pct = (x.p / x.n) * 100;
      const ready = x.p >= x.n && !x.claimed;
      return `<div class="mission ${x.claimed ? 'claimed' : ''}">
        <div class="m-text"><b>${t.text.replace('{n}', x.n)}</b><i><em style="width:${pct}%"></em><span>${x.id === 'mult' ? (x.p >= x.n ? 'DONE' : '') : `${x.p}/${x.n}`}</span></i></div>
        <button class="btn ${ready ? 'btn-green' : 'btn-ghost'} small" data-m="${i}" ${ready ? '' : 'disabled'}>${x.claimed ? ICON.check : `<img src="${this.coinImg}" alt="">${x.reward}`}</button>
      </div>`;
    }).join('');
    const all = L.every((x) => x.claimed);
    const { m, close } = this.openModal(
      `${this.header("TODAY'S MISSIONS", '#3ddc97')}
       <div class="missions">${rows}</div>
       <div class="m-bonus ${all && !d.missions.bonusClaimed ? 'ready' : ''}">${ICON.gift}<div><b>Finish all 3</b><small>Bonus: Golden Chest</small></div><button class="btn ${all && !d.missions.bonusClaimed ? 'btn-pink' : 'btn-ghost'} small" data-act="bonus" ${all && !d.missions.bonusClaimed ? '' : 'disabled'}>${d.missions.bonusClaimed ? ICON.check : 'OPEN'}</button></div>
       <p class="sub">New missions every day.</p>`,
      { cls: 'missions-m' }
    );
    $$('[data-m]', m).forEach((b) =>
      b.addEventListener('click', () => {
        const x = L[+b.dataset.m];
        if (x.claimed || x.p < x.n) return;
        x.claimed = true;
        d.coins += x.reward;
        Save.save(true);
        Audio.play('buy');
        close();
        this.toast(`+${x.reward} COINS`);
        this.renderHome();
        this.openMissions();
      })
    );
    const bb = $('[data-act=bonus]', m);
    bb.addEventListener('click', () => {
      if (!L.every((x) => x.claimed) || d.missions.bonusClaimed) return;
      d.missions.bonusClaimed = true;
      Save.save(true);
      close();
      this.openChest('gold', 'MISSION CHEST!').then(() => this.renderHome());
    });
  }

  // ---------------------------------------------------------------- feature/world/gift
  showFeature(f) {
    return new Promise((resolve) => {
      const { m, close } = this.openModal(
        `<div class="new-tag">NEW!</div>
         <div class="feat-ic">${ICON[f.icon] || ICON.star}</div>
         <h2>${f.title}</h2><p>${f.text}</p>
         <button class="btn btn-green btn-xl" data-act="ok">GOT IT!</button>`,
        { cls: 'feature', onClose: resolve }
      );
      Audio.play('power');
      $('[data-act=ok]', m).addEventListener('click', () => {
        Audio.play('click');
        close();
      });
    });
  }

  showWorld(w, wi) {
    return new Promise((resolve) => {
      const n = WORLDS.length;
      const lap = Math.floor(wi / n);
      const { m, close } = this.openModal(
        `<div class="new-tag">NEW WORLD!</div>
         <div class="world-swatch" style="background:linear-gradient(180deg, ${w.skyTop}, ${w.skyHorizon} 55%, ${w.water} 56%, ${w.waterDeep})"><span style="background:repeating-linear-gradient(0deg, ${w.stripeA} 0 12px, ${w.stripeB} 12px 24px)"></span></div>
         <h2>${w.name}${lap > 0 ? ' +' + lap : ''}</h2><p>Fresh snacks, new views. Keep the streak going!</p>
         <button class="btn btn-pink btn-xl" data-act="ok">LET'S GO!</button>`,
        { cls: 'feature world', onClose: resolve }
      );
      Audio.play('gift');
      SDK.happytime();
      $('[data-act=ok]', m).addEventListener('click', () => {
        Audio.play('click');
        close();
      });
    });
  }

  toast(text, coin = true) {
    const t = el(`<div class="toast">${coin ? `<img src="${this.coinImg}" alt="">` : ''}${text}</div>`);
    this.root.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 400);
    }, 1800);
  }

  async rewarded() {
    return SDK.requestAd('rewarded', {
      onStart: () => {
        Audio.setAdMute(true);
        this.game.paused = true;
      },
      onEnd: () => {
        Audio.setAdMute(false);
        this.game.paused = false;
        this.game.last = performance.now();
      },
    });
  }

  // ================================================================= RESULTS
  showResult(res) {
    this.hudEl.classList.add('hidden');
    document.body.classList.remove('fever');
    const d = Save.data;
    const fail = !res.win;
    let title;
    let sub = '';
    if (fail) {
      title = 'SO CLOSE!';
      sub = `The boss weighed ${this.spec.goal.target}. You were ${res.weight}. Eat more junk on the way and mash faster!`;
    } else if (res.type === 'boss') {
      title = 'BOSS DEFEATED!';
      sub = 'Into the sea he goes!';
    } else {
      title = `LEVEL ${res.level} CLEAR!`;
      if (res.type === 'smash') sub = res.mult >= 10 ? 'You smashed EVERY wall! Legendary!' : res.need ? `Only <b>${res.need}</b> more weight to smash <b>x${res.nextMult}</b>!` : '';
      if (res.type === 'squeeze') sub = res.mult >= 10 ? 'Slipped through every door!' : res.need ? `Just <b>${res.need}</b> lighter for <b>x${res.nextMult}</b>!` : '';
      if (res.type === 'scale') sub = `${res.rating} You weighed ${res.weight} (target ${this.spec.goal.target}).`;
    }
    const stars = [0, 1, 2].map((i) => `<span class="st ${i < res.stars ? 'on' : ''}" style="--i:${i}">${i < res.stars ? ICON.star : ICON.starEmpty}</span>`).join('');
    const adX3 = SDK.adsEnabled && !fail;
    const { m, close } = this.openModal(
      `<div class="res-title ${fail ? 'fail' : ''}">${title}</div>
       ${fail ? '' : `<div class="stars">${stars}</div>`}
       <p class="res-sub">${sub}</p>
       <div class="res-rows">
         <div class="rr"><span>Coins grabbed</span><b><img src="${this.coinImg}" alt="">${res.coins}</b></div>
         ${res.keys ? `<div class="rr keys"><span>Keys found</span><b class="kk">${KEY_SVG} x${res.keys}</b></div>` : ''}
         ${fail ? '' : `<div class="rr"><span>Level bonus</span><b>+${res.base - res.coins}</b></div><div class="rr mult"><span>Finish multiplier</span><b class="mult-b">x${res.mult}</b></div>`}
         ${d.upgrades.coin ? `<div class="rr"><span>Coin Bonus</span><b>+${d.upgrades.coin * 10}%</b></div>` : ''}
       </div>
       <div class="res-total"><img src="${this.coinImg}" alt=""><b id="res-total">0</b></div>
       <div class="res-btns">
         ${fail ? `<button class="btn btn-yellow btn-xl" data-act="retry">${ICON.retry}<span>RETRY</span></button>` : `<button class="btn btn-green btn-xl" data-act="claim"><span>CLAIM</span></button>`}
         ${adX3 ? `<button class="btn btn-pink" data-act="x3">${ICON.ad}<span>CLAIM x3</span></button>` : ''}
       </div>
       ${fail ? '' : `<div class="res-gift"><span class="sb-ic"><img src="${this.chestImg.silver}" alt=""></span><div class="gift-bar"><em style="width:${d.gift}%"></em></div><small>${d.gift + 34 >= 100 ? 'CHEST READY!' : 'LEVEL CHEST ' + Math.min(3, Math.round(d.gift / 34) + 1) + '/3'}</small></div>`}
       ${fail ? '' : this.nextUpHtml(res.level + 1)}`,
      { cls: 'result', dismiss: false }
    );
    // count-up
    const tEl = $('#res-total', m);
    const t0 = performance.now();
    const dur = 900;
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      const v = Math.round(res.total * (1 - Math.pow(1 - k, 3)));
      tEl.textContent = fmt(v);
      if (k < 1) {
        if (Math.random() < 0.5) Audio.play('tick', k * 12);
        requestAnimationFrame(step);
      } else Audio.play('stamp');
    };
    setTimeout(() => requestAnimationFrame(step), 450);
    if (!fail)
      [0, 1, 2].forEach((i) => {
        if (i < res.stars) setTimeout(() => Audio.play('star', i), 300 + i * 220);
      });
    const done = async (k) => {
      close();
      await this.claim(res, k);
    };
    const cb = $('[data-act=claim]', m);
    if (cb) cb.addEventListener('click', () => done(1));
    const x3 = $('[data-act=x3]', m);
    if (x3)
      x3.addEventListener('click', async () => {
        const ok = await this.rewarded();
        done(ok ? 3 : 1);
      });
    const rb = $('[data-act=retry]', m);
    if (rb)
      rb.addEventListener('click', async () => {
        Audio.play('click');
        close();
        await this.claim(res, 1);
      });
  }

  nextUpHtml(lvl) {
    const t = goalFor(lvl);
    const g = GOALS[t];
    const f = FEATURES.find((x) => x.level === lvl);
    const title = t === 'boss' ? `BOSS FIGHT (${bossWeight(lvl)})` : t === 'scale' ? 'WEIGH-IN' : g.title;
    const newWorld = worldIndexOf(lvl) > worldIndexOf(lvl - 1);
    const extra = newWorld ? ` · NEW WORLD: ${worldOf(lvl).name}` : f ? ` · NEW: ${f.title}` : '';
    return `<div class="next-up" style="--gc:${g.color}">NEXT UP: <b>${title}</b>${extra}</div>`;
  }

  async claim(res, k) {
    const d = Save.data;
    const gain = res.total * k;
    d.coins += gain;
    const s = d.stats;
    s.junk += res.stats.junk;
    s.veg += res.stats.veg;
    s.walls += res.stats.walls;
    s.gates += res.stats.gates;
    s.coins += res.stats.coins;
    s.plays++;
    s.bestMult = Math.max(s.bestMult, res.mult);
    if (res.stars >= 3) s.threeStars++;
    this.progressMissions(res);
    let gift = false;
    if (res.win) {
      s.levels++;
      d.level++;
      d.gift = Math.min(100, d.gift + 34);
      gift = d.gift >= 100;
      if (res.type === 'boss') {
        d.bossesBeaten++;
        SDK.happytime();
        const sk = SKINS.find((x) => x.unlock === 'boss' && x.bossLevel === res.level);
        if (sk && !d.owned.includes(sk.id)) {
          d.owned.push(sk.id);
          setTimeout(() => this.toast(`${sk.name} unlocked!`), 600);
        }
      }
    }
    d.keys = Math.min(3, d.keys + (res.keys || 0));
    SDK.reportProgress(((d.level - 1) / CONFIG.FINISH_LEVEL_FOR_100) * 100);
    Save.save(true);
    this.toast(`+${fmt(gain)} COINS`);
    if (gift) {
      d.gift = 0;
      d.giftsOpened++;
      Save.save(true);
      await this.openChest(d.giftsOpened % 3 === 0 ? 'gold' : 'silver', 'LEVEL CHEST!');
    }
    if (d.keys >= 3) await this.openKeyRoom();
    this.autoNext = !!d.nonstop;
    // midgame ad between levels (Full Launch only; disabled during Basic Launch)
    if (res.win && SDK.adsEnabled && d.level > 4 && d.level % 3 === 0) {
      await SDK.requestAd('midgame', {
        onStart: () => Audio.setAdMute(true),
        onEnd: () => Audio.setAdMute(false),
      });
    }
    this.game.loadLevel(d.level);
  }
}
