# Belly Blitz

A snack-choice runner built for **CrazyGames** (HTML5, three.js, CrazyGames SDK v3).

Eat junk food to grow huge, eat veggies to slim down, and pick the right gates. Each level has a different finish, so the "right" size changes every level:

| Finish | Goal | What happens |
| --- | --- | --- |
| **Smash** | GET BIG | Body-slam through 9 rainbow walls. Each wall burns weight, and the further you get, the higher the multiplier (x2 to x10). |
| **Squeeze** | GET SLIM | Squeeze through jelly doors that keep getting narrower (x2 to x10). |
| **Weigh-in** | HIT a target number | Land on a giant scale. PERFECT (±5) pays x5, GREAT x3, GOOD x2. |
| **Sumo boss** (every 5th level) | Outweigh the boss | Mash to push the boss into the sea. |

## What's in the game

- **The runner's body changes shape as weight changes**, from a skinny "TWIG" to an "ABSOLUTE UNIT", with springy inflate/deflate, belly jiggle, waddle and chubby cheeks. There are separate animations for running, smashing, getting stuck in a door, sumo pushing, jumping, hoverboarding, stumbling and dancing.
- **Mechanics are introduced over time**, with a "NEW!" card for each one. Gates arrive at level 2 (green helps your goal, red hurts it), smashable walls at 3, beach balls at 4, the sumo boss at 5, Snack Fever at 6, gym and buffet lanes at 7, hoverboards and coin magnets at 8, jump ramps at 9, party hammers at 11, tight squeeze gaps at 12 and mystery gates at 13.
- **Five worlds** that rotate every 10 levels: Candy Coast, Sunset Pier, Neon Night, Frosty Treats and Cosmic Diner. Levels never run out; they are generated deterministically, so retries are fair.
- **Meta-progression that always offers a next goal:**
  - 14 skins, girls and boys. Three are unlocked by beating a boss, completing a 7-day streak, or opening gift boxes.
  - 3 upgrades: Snack Power, Veggie Power and Coin Bonus.
  - A gift box fills every 3 levels.
  - A 7-day daily-reward streak, with a golden skin on day 7.
  - A free lucky-wheel spin every 4 hours.
  - 3 daily missions plus a bonus chest.
  - Results include a near-miss line ("Only 12 more weight to smash x8!") and a "NEXT UP" teaser for the next level.
- **Juice:** hit-stop and slow-mo, screen shake, flying wall debris, confetti, crumbs, sparkles, speed lines, combo counter, Snack Fever rainbow mode, floating numbers and a stamp for each multiplier.
- **Fully original art and audio, with no external assets.** All 3D models are generated in code from primitives with toon shading, rim light and ink outlines. Every sound effect and all music (menu, run and boss tracks) is synthesized live with WebAudio. The two fonts (Lilita One and Fredoka) are bundled under the SIL OFL.
- **Unique UI:** a "candy sticker" style with thick plum ink outlines, white sticker rims, halftone panels, notched ribbons and 3D-rendered icons and skin thumbnails.

## CrazyGames requirements checklist

Sources: <https://docs.crazygames.com/requirements/intro/>, [quality](https://docs.crazygames.com/requirements/quality/), [technical](https://docs.crazygames.com/requirements/technical/), [gameplay](https://docs.crazygames.com/requirements/gameplay/), [basic launch metrics](https://docs.crazygames.com/resources/basic-launch-metrics/).

| Requirement | How Belly Blitz meets it |
| --- | --- |
| Initial download ≤ 50 MB (≤ 20 MB for mobile homepage), total ≤ 250 MB, ≤ 1500 files | About **0.75 MB** in **8 files** (`npm run package`). |
| Relative paths only | Every asset is referenced relatively. The only absolute URL is the official SDK script. |
| SDK: Gameplay start event when the player reaches a playable state | `gameplayStart()` fires on the first drag or key press of a run, and again on resume. `gameplayStop()` fires on pause and on the results screen. It is not called for tab or focus changes, as the docs ask. |
| SDK: loading events (optional) | `loadingStart()` and `loadingStop()` wrap the boot sequence. |
| Mute audio setting (Full) | `game.settings.muteAudio` and its change listener override the in-game Music/Sound toggles. |
| Progress save (Full) | The CrazyGames **Data module** stores all progress (localStorage fallback only when the SDK is unavailable). **Turn on the "Progress Save" toggle when you submit.** |
| Ads | Basic Launch does not allow ads. All ad code (midgame between levels, rewarded x3 coins and extra wheel spin) is already wired but switched off with `CONFIG.ADS_ENABLED = false` in `src/config.js`. For Full Launch, set it to `true`. The game mutes and pauses during ads and handles `adError`. |
| `happytime()` used sparingly | Only on beating a boss, unlocking a new world, the golden daily skin and a 1000-coin wheel jackpot. |
| Game completion % | `reportGameCompletedPercentage` is reported on load and after each level. Level 50 counts as 100%. |
| Land in gameplay with ≤ 1 click | New players load straight onto the start line, and one drag starts the run. Menus are revealed gradually (upgrades from level 2, daily, wheel and missions from level 3). |
| Works with mouse, keyboard and touch | Drag with mouse or touch. Arrow keys or A/D (key labels follow the player's layout, so AZERTY shows Q/D). Space starts and mashes. P pauses. Escape and Ctrl+W are never used. |
| Device detection via SDK, not touch detection | `SDK.user.systemInfo.device.type` chooses between desktop and mobile hints. |
| Landscape on desktop, portrait OK | The layout adapts to landscape and portrait, and the camera FOV adapts in portrait. It was checked at 821×462, 1280×720 and 450×800 (DPR 1). |
| Readable at all listed iframe sizes | UI is sized in rem, scaled from the viewport (clamped to a minimum of 12 px). |
| Consistent physics at 60/144/240 Hz | Simulation runs in fixed substeps of at most 1/120 s, and all animation is driven by dt. |
| No custom fullscreen button | None. |
| No external links or cross-promotion | None. |
| English | Yes. |
| PEGI 12 | Cartoon snacks, no violence beyond slapstick, and both "big" and "slim" goals are celebrated. |
| `user-select: none`, no page scroll or context menu | Implemented as in the docs' "common fixes" (wheel, arrows and space scrolling blocked; context menu blocked). |
| iOS audio resume | The AudioContext is resumed on `touchend` and `pointerdown`, and suspended while the tab is hidden. |
| Chromebook 4 GB friendly | Auto quality drops the pixel ratio and then shadows when FPS is low. Food and coins use instanced meshes. There is a manual Graphics option (Auto/High/Low). |

### Basic Launch metrics design notes
- **Conversion** (a play of at least 1 minute, target 80%+): the build is tiny, loads in a few seconds and starts on the first drag, so the first level is playing within seconds.
- **Average play time** (10+ minutes): levels last about 40–60 seconds, each with a payoff (multiplier, coins, stars), and there is always a next goal (upgrade, skin, gift box or mission).
- **Day-1 retention** (10–15%): daily streak, golden skin on day 7, 4-hour wheel cooldown, daily missions, saved progress.
- **CTR**: covers follow the guidelines (one focal character, title only, no borders or extra text).

## Submission kit

`marketing/` contains:
- `cover-landscape-1920x1080.png`, `cover-portrait-800x1200.png`, `cover-square-800x800.png`
- `preview-landscape-1920x1080.mp4`, `preview-portrait-1080x1620.mp4`: 18 s, no sound, each opening on the static cover.

Suggested portal text:

- **Description:** *Eat, choose, SMASH! In Belly Blitz every level asks for a different body. Gobble burgers to grow into an absolute unit and crash through walls, munch veggies to slip through tiny doors, or hit the exact weight on the giant scale. Pick the right gates, dodge beach balls, ride hoverboards and push sumo bosses into the sea. Unlock 14 skins, upgrade your snack powers, and explore five tasty worlds.*
- **Controls:** *Mouse / touch: hold and drag to steer. Keyboard: Left/Right arrows or A/D to steer, Space to start and to mash in boss fights, P to pause.*
- **Orientation:** landscape and portrait both supported.
- **Progress Save:** ON (uses the Data module).

## Development

```bash
npm install
npm run build      # -> dist/
npm run serve      # http://localhost:8080 (SDK runs in "local" mode on localhost)
npm run package    # -> belly-blitz-crazygames.zip (upload this)
```

Handy query flags on localhost: `?muteAudio=true` (tests the SDK mute setting), `?cover=landscape|portrait|square` (marketing hero shot).

### Project layout
```
public/            index.html (instant CSS loading screen), style.css, fonts (OFL)
src/main.js        boot: SDK init -> loading events -> save -> scene -> level
src/sdk.js         safe CrazyGames SDK v3 wrapper (no-ops when unavailable)
src/save.js        progress save (Data module / localStorage fallback)
src/audio.js       WebAudio synth: all SFX + 3 music tracks
src/config.js      skins, worlds, upgrades, daily rewards, wheel, missions, feature unlocks
src/level.js       deterministic level generator + goals
src/game.js        runtime: player, pickups, gates, obstacles, power-ups, fever, finishes, boss, camera
src/ui.js          HUD, home, results, wardrobe, upgrades, daily, wheel, missions, gifts, settings
src/scene/*        toon materials, procedural models, character, world, level meshes, particles
src/cover.js       marketing capture mode
```

## Credits
- three.js (MIT)
- Fonts: Lilita One by Juan Montoreano, Fredoka by Milena Brandão (both SIL Open Font License 1.1, see `public/fonts/`)
- All models, sounds and music are procedurally generated in this codebase.
