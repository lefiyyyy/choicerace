// ---------------------------------------------------------------------------
// Belly Blitz - global configuration & content tables
// ---------------------------------------------------------------------------

export const CONFIG = {
  // CrazyGames Basic Launch: ads are not allowed and are disabled by the platform.
  // Flip to true once the game is selected for Full Launch (all ad code is already wired).
  ADS_ENABLED: false,
  SAVE_KEY: 'bellyblitz_save_v1',
  TRACK_W: 8, // playable track width (x from -4 to 4)
  W_MIN: 10,
  W_MAX: 400,
  W_START: 50,
  FINISH_LEVEL_FOR_100: 50, // "completion" milestone reported to CrazyGames
};

// Weight -> body shape helpers -------------------------------------------------
export function fatOf(w) {
  return Math.max(0, Math.min(1.32, (w - 30) / 255));
}
export function thinOf(w) {
  return Math.max(0, Math.min(1, (30 - w) / 20));
}
export function bodyWidth(w) {
  return 0.72 + 2.1 * fatOf(w) - 0.2 * thinOf(w);
}
export function sizeTier(w) {
  if (w < 25) return 'TWIG';
  if (w < 45) return 'SLIM';
  if (w < 80) return 'SNACKY';
  if (w < 130) return 'CHUNKY';
  if (w < 200) return 'MEGA';
  if (w < 300) return 'ABSOLUTE UNIT';
  return 'COLOSSAL';
}

// Skins ------------------------------------------------------------------------
// unlock: 'free' | 'coins' | 'boss' (beat boss at level N) | 'daily' (7-day streak) | 'gift' (gift boxes)
export const SKINS = [
  { id: 'bella', name: 'Bella', gender: 'girl', skin: '#f7c9a6', hair: '#7a3b1d', hairStyle: 'bun', top: '#ff4b5c', bottom: '#ff4b5c', dress: true, shoes: '#e0263f', acc: [], unlock: 'free', price: 0 },
  { id: 'benny', name: 'Benny', gender: 'boy', skin: '#eab58f', hair: '#2b1b14', hairStyle: 'spiky', top: '#3aa7ff', bottom: '#f2c46b', dress: false, shoes: '#ffffff', acc: [], unlock: 'free', price: 0 },
  { id: 'sam', name: 'Sporty Sam', gender: 'boy', skin: '#c98d66', hair: '#1d1410', hairStyle: 'short', top: '#2ed47a', bottom: '#1f3b73', dress: false, shoes: '#ffdd33', acc: ['headband'], accColor: '#ffffff', unlock: 'coins', price: 400 },
  { id: 'chloe', name: 'Chef Chloe', gender: 'girl', skin: '#f9d3b4', hair: '#e8a33c', hairStyle: 'ponytail', top: '#ffffff', bottom: '#2a2a3a', dress: false, shoes: '#2a2a3a', acc: ['chefhat', 'bowtie'], accColor: '#ff4b5c', unlock: 'coins', price: 800 },
  { id: 'bo', name: 'Beach Bo', gender: 'boy', skin: '#f0c19c', hair: '#f5d36b', hairStyle: 'short', top: '#ff7ab8', bottom: '#29c5c5', dress: false, shoes: '#ff9f1c', acc: ['shades'], unlock: 'coins', price: 1200 },
  { id: 'pia', name: 'Princess Pia', gender: 'girl', skin: '#f7cfb2', hair: '#ffd34d', hairStyle: 'long', top: '#ff8fd0', bottom: '#ff8fd0', dress: true, shoes: '#c04dff', acc: ['crown'], unlock: 'coins', price: 2000 },
  { id: 'nori', name: 'Ninja Nori', gender: 'girl', skin: '#f2c8a0', hair: '#141018', hairStyle: 'ponytail', top: '#2b2540', bottom: '#2b2540', dress: false, shoes: '#2b2540', acc: ['headband'], accColor: '#ff3355', unlock: 'coins', price: 3000 },
  { id: 'max', name: 'Super Snack', gender: 'boy', skin: '#e6b18c', hair: '#3a2416', hairStyle: 'spiky', top: '#ff3b3b', bottom: '#2f62ff', dress: false, shoes: '#ffd23f', acc: ['cape'], accColor: '#ffd23f', unlock: 'coins', price: 4500 },
  { id: 'sora', name: 'Sumo Sora', gender: 'boy', skin: '#f3c7a0', hair: '#141018', hairStyle: 'topknot', top: '#f3c7a0', bottom: '#5b3ccf', dress: false, shoes: '#f3c7a0', acc: ['mawashi'], accColor: '#5b3ccf', unlock: 'boss', bossLevel: 10, price: 0 },
  { id: 'vera', name: 'Viking Vera', gender: 'girl', skin: '#fad9c0', hair: '#ff8c3a', hairStyle: 'braids', top: '#6d8cff', bottom: '#7a4b2a', dress: false, shoes: '#7a4b2a', acc: ['vikinghelm'], unlock: 'coins', price: 6500 },
  { id: 'ace', name: 'Astro Ace', gender: 'boy', skin: '#d99c74', hair: '#1d1410', hairStyle: 'short', top: '#f4f6ff', bottom: '#f4f6ff', dress: false, shoes: '#ff6b2c', acc: ['astrohelm'], unlock: 'coins', price: 9000 },
  { id: 'bea', name: 'Busy Bea', gender: 'girl', skin: '#f7cfae', hair: '#2b1b14', hairStyle: 'bob', top: '#ffd21f', bottom: '#2b2540', dress: true, shoes: '#2b2540', acc: ['antennae', 'stripes'], unlock: 'chest', price: 0 },
  { id: 'dex', name: 'Disco Dex', gender: 'boy', skin: '#8d5a3b', hair: '#1d1410', hairStyle: 'afro', top: '#b14dff', bottom: '#b14dff', dress: false, shoes: '#ffffff', acc: ['shades'], unlock: 'chest', price: 0 },
  { id: 'goldie', name: 'Golden Goldie', gender: 'girl', skin: '#f7c9a6', hair: '#ffef9a', hairStyle: 'bun', top: '#ffc93c', bottom: '#ffc93c', dress: true, shoes: '#ffe680', acc: ['crown'], unlock: 'daily', price: 0, shiny: true },
];

// Worlds (themes) - every 10 levels ---------------------------------------------
export const WORLDS = [
  { name: 'Candy Coast', icing: '#fff3fa', sponge: '#f6c48c', jam: '#ff6f9c', cream: '#fffaf0', caneA: '#ffffff', caneB: '#a07bff',  skyTop: '#62c6ff', skyHorizon: '#dff7ff', sun: '#fff7d1', water: '#3fd0ef', waterDeep: '#1b93dc', foam: '#f2fdff', stripeA: '#dcd0ff', stripeB: '#fff5fb', rail: '#a07bff', pier: '#c7b6ff', fog: '#d4f1ff', deco: 'islands', night: false },
  { name: 'Sunset Pier', icing: '#fff0dc', sponge: '#c97f4a', jam: '#ff4f7b', cream: '#ffe9d0', caneA: '#ffffff', caneB: '#ff5c8a',  skyTop: '#ff7aa8', skyHorizon: '#ffd79a', sun: '#fff1c4', water: '#f0789f', waterDeep: '#7b3fa8', foam: '#ffe3ef', stripeA: '#ffd9bf', stripeB: '#fff5ea', rail: '#ff5c8a', pier: '#ffb38a', fog: '#ffc9b0', deco: 'buoys', night: false },
  { name: 'Neon Night', icing: '#ff7af0', sponge: '#2e2470', jam: '#18f0ff', cream: '#4b3aa8', caneA: '#2c2068', caneB: '#18f0ff',  skyTop: '#0d0830', skyHorizon: '#4c1f86', sun: '#ff7bf2', water: '#211a6b', waterDeep: '#0b0830', foam: '#ff5fe0', stripeA: '#2c2068', stripeB: '#3b2c8a', rail: '#18f0ff', pier: '#3a2a7a', fog: '#2a1660', deco: 'neon', night: true },
  { name: 'Frosty Treats', icing: '#ffffff', sponge: '#7a4428', jam: '#ff9fc4', cream: '#fff4dc', caneA: '#ffffff', caneB: '#6fb0ff',  skyTop: '#8fd0ff', skyHorizon: '#f4fbff', sun: '#ffffff', water: '#7fe3f2', waterDeep: '#3d9fe0', foam: '#ffffff', stripeA: '#dff2ff', stripeB: '#ffffff', rail: '#6fb0ff', pier: '#bfe2ff', fog: '#e4f5ff', deco: 'icebergs', night: false, snow: true },
  { name: 'Cosmic Diner', icing: '#ffd3f3', sponge: '#6a4bc0', jam: '#ffc93c', cream: '#f3e6ff', caneA: '#ffffff', caneB: '#ffc93c',  skyTop: '#160934', skyHorizon: '#6f36e8', sun: '#ffd36b', water: '#4a2aa0', waterDeep: '#1a0d48', foam: '#c9a6ff', stripeA: '#ffd3f3', stripeB: '#fff0fb', rail: '#ffc93c', pier: '#8a6ad8', fog: '#3a1f80', deco: 'planets', night: true },
];
export function worldOf(level) {
  return WORLDS[Math.floor((level - 1) / 10) % WORLDS.length];
}
export function worldIndexOf(level) {
  return Math.floor((level - 1) / 10);
}

// Upgrades ---------------------------------------------------------------------
export const UPGRADES = [
  { id: 'snack', name: 'Snack Power', desc: 'Junk food packs more weight', icon: 'burger', max: 25, base: 60 },
  { id: 'veggie', name: 'Veggie Power', desc: 'Veggies burn more weight', icon: 'broccoli', max: 25, base: 60 },
  { id: 'coin', name: 'Coin Bonus', desc: '+10% coins every level', icon: 'coin', max: 30, base: 90 },
];
export function upgradeCost(u, lvl) {
  return Math.round((u.base * Math.pow(1.38, lvl)) / 5) * 5;
}

// Daily rewards (7-day streak) ------------------------------------------------
export const DAILY_REWARDS = [
  { coins: 100 },
  { coins: 150 },
  { coins: 250 },
  { coins: 350 },
  { coins: 500 },
  { coins: 750 },
  { skin: 'goldie', coins: 2000 },
];

// Lucky wheel ------------------------------------------------------------------
export const WHEEL = [
  { coins: 50, w: 22, color: '#ff8fc7' },
  { coins: 150, w: 16, color: '#ffd23f' },
  { coins: 75, w: 20, color: '#7be0ff' },
  { coins: 500, w: 5, color: '#b69cff' },
  { coins: 100, w: 18, color: '#7cf0a8' },
  { coins: 250, w: 10, color: '#ff9f5a' },
  { coins: 60, w: 21, color: '#ff8fc7' },
  { coins: 1000, w: 2, color: '#ff4d6d' },
];
export const WHEEL_COOLDOWN_MS = 4 * 60 * 60 * 1000;

// Daily missions -----------------------------------------------------------------
export const MISSION_TYPES = [
  { id: 'junk', text: 'Eat {n} junk snacks', min: 40, max: 90, reward: 150 },
  { id: 'veg', text: 'Eat {n} veggies', min: 30, max: 70, reward: 150 },
  { id: 'coins', text: 'Grab {n} coins on the track', min: 60, max: 140, reward: 120 },
  { id: 'gates', text: 'Run through {n} gates', min: 8, max: 18, reward: 120 },
  { id: 'walls', text: 'Smash {n} walls', min: 10, max: 30, reward: 200 },
  { id: 'levels', text: 'Finish {n} levels', min: 3, max: 6, reward: 200 },
  { id: 'mult', text: 'Hit a x{n} finish multiplier', min: 5, max: 8, reward: 250, single: true },
  { id: 'perfect', text: 'Get {n} three-star finishes', min: 2, max: 4, reward: 220 },
];

// Level goals -------------------------------------------------------------------
export const GOALS = {
  smash: { title: 'GET BIG!', sub: 'Smash the walls at the finish', color: '#ff8c42', icon: 'burger' },
  squeeze: { title: 'GET SLIM!', sub: 'Squeeze through the tiny doors', color: '#3ddc97', icon: 'broccoli' },
  scale: { title: 'HIT {t}!', sub: 'Land on the scale at exactly {t}', color: '#5ac8fa', icon: 'scale' },
  boss: { title: 'BOSS: OUTWEIGH {t}!', sub: 'Get heavier than the sumo boss, then mash!', color: '#ff4d6d', icon: 'boss' },
};

// Mechanics introduced over time (shown as "NEW!" cards) ------------------------------------
export const FEATURES = [
  { level: 2, id: 'gates', title: 'Choice Gates', text: 'Green gates help your goal, red ones hurt it. Pick a side fast!', icon: 'gate' },
  { level: 3, id: 'walls', title: 'Smashable Walls', text: 'Heavy enough? Crash right through for bonus coins!', icon: 'wall' },
  { level: 4, id: 'balls', title: 'Beach Balls', text: 'Dodge the bouncing balls or you will drop coins.', icon: 'ball' },
  { level: 5, id: 'boss', title: 'Sumo Boss', text: 'Outweigh the boss, then MASH to push them into the sea!', icon: 'boss' },
  { level: 6, id: 'fever', title: 'Snack Fever', text: 'Chain 20 pickups without a bump to go into FEVER mode!', icon: 'fever' },
  { level: 7, id: 'pads', title: 'Gym & Buffet Lanes', text: 'Blue lanes burn weight, orange lanes pile it on.', icon: 'pads' },
  { level: 8, id: 'board', title: 'Hoverboards & Magnets', text: 'Grab them for speed, coin magnets and no bumps!', icon: 'board' },
  { level: 9, id: 'ramps', title: 'Jump Ramps', text: 'Big air = big coins. Lighter runners fly higher!', icon: 'ramp' },
  { level: 11, id: 'hammers', title: 'Party Hammers', text: 'Time your run past the swinging hammers.', icon: 'hammer' },
  { level: 12, id: 'gaps', title: 'Tight Squeeze', text: 'Too wide for the gap? It squeezes the snacks right out of you!', icon: 'gap' },
  { level: 13, id: 'mystery', title: 'Mystery Gates', text: 'Purple gates are a gamble. Feeling lucky?', icon: 'mystery' },
];

// Hats: any hat fits any runner. Cheap ones keep something always affordable.
export const HATS = [
  { id: 'none', name: 'No Hat', price: 0 },
  { id: 'cap', name: 'Ball Cap', price: 120, color: '#ff4d6d' },
  { id: 'headband', name: 'Sweatband', price: 150, color: '#3ddc97' },
  { id: 'flower', name: 'Hibiscus', price: 220, color: '#ff5fa2' },
  { id: 'partyhat', name: 'Party Hat', price: 300, color: '#5ac8fa' },
  { id: 'shades', name: 'Cool Shades', price: 380 },
  { id: 'bunny', name: 'Bunny Ears', price: 520, color: '#ffffff' },
  { id: 'chefhat', name: 'Chef Hat', price: 650 },
  { id: 'antennae', name: 'Bug Antennae', price: 800 },
  { id: 'vikinghelm', name: 'Viking Helm', price: 1100 },
  { id: 'halo', name: 'Halo', price: 1500, chestOnly: false },
  { id: 'crown', name: 'Royal Crown', price: 2400 },
  { id: 'astrohelm', name: 'Space Helmet', price: 3200 },
];
export const HEAD_ACC = ['headband', 'chefhat', 'crown', 'shades', 'vikinghelm', 'astrohelm', 'antennae', 'cap', 'partyhat', 'bunny', 'flower', 'halo', 'mask'];

// Outfit colours ("dyes") recolour the current runner's clothes.
export const DYES = [
  { id: 'none', name: 'Original', price: 0 },
  { id: 'cherry', name: 'Cherry', price: 90, top: '#ff3355', bottom: '#ff3355' },
  { id: 'bubblegum', name: 'Bubblegum', price: 110, top: '#ff8fd0', bottom: '#ff8fd0' },
  { id: 'mint', name: 'Mint', price: 130, top: '#3ddc97', bottom: '#2a9d74' },
  { id: 'ocean', name: 'Ocean', price: 160, top: '#2f8cff', bottom: '#1f3b73' },
  { id: 'sunny', name: 'Sunny', price: 190, top: '#ffd23f', bottom: '#ff8c42' },
  { id: 'grape', name: 'Grape', price: 240, top: '#9b5cff', bottom: '#5b3ccf' },
  { id: 'noir', name: 'Noir', price: 320, top: '#2b2540', bottom: '#141018' },
  { id: 'candy', name: 'Candy Stripe', price: 450, top: '#ffffff', bottom: '#ff5fa2' },
  { id: 'gold', name: 'Gold Rush', price: 900, top: '#ffc93c', bottom: '#e0a21c', shiny: true },
];

// Chests: bought with coins, earned from levels or opened with keys.
export const CHESTS = {
  wood: { name: 'Snack Chest', price: 280, color: '#c07a3a', trim: '#ffd23f', coins: [70, 160], items: 1, itemChance: 0.45, skinChance: 0 },
  silver: { name: 'Silver Chest', price: 750, color: '#b9c6e0', trim: '#5ac8fa', coins: [160, 360], items: 2, itemChance: 0.7, skinChance: 0.06 },
  gold: { name: 'Golden Chest', price: 1900, color: '#ffc93c', trim: '#ff5fa2', coins: [380, 800], items: 2, itemChance: 1, skinChance: 0.22 },
  key: { name: 'Key Chest', price: 0, color: '#9b5cff', trim: '#ffd23f', coins: [40, 260], items: 1, itemChance: 0.12, skinChance: 0.03 },
};

// the runner's final look: skin + equipped hat + outfit dye
export function lookFor(skinId, hatId = 'none', dyeId = 'none') {
  const skin = SKINS.find((x) => x.id === skinId) || SKINS[0];
  const look = { ...skin, acc: [...skin.acc] };
  const hat = HATS.find((h) => h.id === hatId);
  if (hat && hat.id !== 'none') {
    look.acc = look.acc.filter((a) => !HEAD_ACC.includes(a));
    look.acc.push(hat.id);
    look.hatColor = hat.color;
  }
  const dye = DYES.find((d) => d.id === dyeId);
  if (dye && dye.id !== 'none') {
    look.top = dye.top;
    look.bottom = dye.bottom;
    if (dye.shiny) look.shiny = true;
    if (look.acc.includes('stripes')) look.acc = look.acc.filter((a) => a !== 'stripes');
  }
  return look;
}
