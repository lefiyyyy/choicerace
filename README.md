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

- **A sculpted 3D runner whose body really changes.** Each runner is one seamless, smooth, skinned mesh with realistic proportions (girl in a strap dress with a bun and heels, casual girls, boys). It is built in code from lofted torso rings, limb tubes and clothing shells (strap dress, shirt, shorts). Weight drives morph targets (belly, hips, butt, thighs, arms, chin, cheeks), so the runner smoothly goes from skinny "TWIG" to round "ABSOLUTE UNIT", with springy inflate, belly jiggle and a heavier waddle. 18-bone skeleton with run, smash, stuck-in-a-door, sumo push, jump, hoverboard, stumble and dance animations.
- **A dessert world with a living sea:** the track is a cake bridge (biscuit tiles, sponge and jam layers, dripping icing, candy-cane rails, lollipops and gumdrops) and every level ends at a giant sprinkle donut. Around it: dolphins that jump next to you, seagull flocks, rubber ducks, sailboats, a lighthouse, cake islands and hot-air balloons, with icebergs, neon pylons and planets in the later worlds.
- **A runner with personality:** stylised toy proportions (bigger head, hands and feet) and a fully animated face: blinking eyes that look where you steer, eyebrows, eyelashes and a mouth that chomps. She grins at junk food, crunches veggies, cheers through good gates, gasps at bad ones and pouts when she fails.
- **Rendering:** soft PBR "toy" materials lit by a generated sky environment, sun shadows that follow the runner, and a custom post pass (HDR bloom, colour grade, vignette, coloured screen pulses on gates, a white flash at the finish). Turned off automatically on weak devices.
- **Tracks that move:** every level has hills, dips and left/right bends and S-wiggles (flat and straight at the start pad and the finish), plus more choice gates, gate gauntlets (two gates in a row) and tutorial gates on level 1.
- **Every level wants a different size:** smash walls (GET BIG), squeeze through jelly doors (GET SLIM), hit an exact number on the scale, or outweigh the sumo boss every 5th level.
- **Main menu** with a big PLAY button (one click to play), a road map of the next levels (boss, level chest, new world), and a **NONSTOP** switch (on by default) that chains straight into the next level after a 5-second countdown.
- **Chests everywhere:**
  - **Level Chest** fills every 3 levels (every third one is golden).
  - **Keys** appear on the track; collect 3 to enter the **Key Room** and pick 3 of 9 chests (one hides the best prize).
  - **Free chest** every 2 hours, **chest shop** (Snack, Silver, Golden), **golden chest** for finishing all daily missions.
  - Chests give coins, hats, outfit colors and chest-only runners.
- **Always something to buy:** Shop with Runners (14), Hats (12, from 120 coins), Outfit Colors (9, from 90 coins) and Chests, plus 3 upgrades on the menu. The menu shows how many items you can afford right now and the next thing you are saving for.
- **Daily hooks:** 7-day daily reward streak (golden runner on day 7), free lucky wheel every 4 hours, 3 daily missions.
- Mechanics are introduced gradually with "NEW!" cards (gates, walls, beach balls, boss, Snack Fever, gym and buffet lanes, hoverboards, ramps, hammers, squeeze gaps, mystery gates). Five worlds rotate every 10 levels; levels never run out.
- Juice: hit-stop, screen shake, FOV kicks, camera banking in bends, dust puffs under heavy runners, flying wall debris, confetti, combo counter, Snack Fever rainbow mode, floating numbers and multiplier stamps.
- Original synthesized soundtrack (menu, run and boss songs) with pads, marimba, an FM bell lead, ping-pong delay and room reverb.
- Fully original assets: every model, the runners, all sound effects and the music are generated in code; the two fonts are bundled under the SIL OFL.

## CrazyGames requirements checklist

Sources: <https://docs.crazygames.com/requirements/intro/>, [quality](https://docs.crazygames.com/requirements/quality/), [technical](https://docs.crazygames.com/requirements/technical/), [gameplay](https://docs.crazygames.com/requirements/gameplay/), [basic launch metrics](https://docs.crazygames.com/resources/basic-launch-metrics/).

| Requirement | How Belly Blitz meets it |
| --- | --- |
| Initial download ≤ 50 MB (≤ 20 MB for mobile homepage), total ≤ 250 MB, ≤ 1500 files | About **0.8 MB** in **8 files** (`npm run package`). |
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
| Chromebook 4 GB friendly | Auto quality first lowers the pixel ratio, then turns off post-processing, then turns off shadows when FPS is low. Food and coins use instanced meshes. There is a manual Graphics option (Auto/High/Low). |

### Basic Launch metrics design notes
- **Conversion** (a play of at least 1 minute, target 80%+): the build is tiny, loads in a few seconds and starts on the first drag, so the first level is playing within seconds.
- **Average play time** (10+ minutes): levels last about 40–60 seconds, each with a payoff (multiplier, coins, stars), and there is always a next goal (upgrade, skin, gift box or mission).
- **Day-1 retention** (10–15%): daily streak, golden skin on day 7, 4-hour wheel cooldown, daily missions, saved progress.
- **CTR**: covers follow the guidelines (one focal character, title only, no borders or extra text).

## Submission kit

Everything needed for the upload is committed in `dist/`:
- `dist/belly-blitz-crazygames.zip`: **upload this** (index.html at the zip root).
- `dist/game/`: the same build unzipped.
- `dist/covers/`: `cover-landscape-1920x1080.png`, `cover-portrait-800x1200.png`, `cover-square-800x800.png`
- `dist/videos/`: `preview-landscape-1920x1080.mp4`, `preview-portrait-1080x1620.mp4` (2:3): 18 s, no sound, each opening on the static cover.
- `dist/SUBMISSION.md`: ready-to-paste form texts (Category, Tags, Description, Controls).

Portal settings:

- **Category:** Casual. **Tags:** Running, 3D, Hypercasual, Food, Funny (full description and controls text in `dist/SUBMISSION.md`).
- **Orientation:** landscape and portrait both supported.
- **Progress Save:** ON (uses the Data module).

## Development

```bash
npm install
npm run build      # -> dist/game/
npm run serve      # serves dist/game on http://localhost:8080 (SDK runs in "local" mode on localhost)
npm run package    # -> dist/belly-blitz-crazygames.zip (upload this)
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
src/scene/*        body.js (parametric skinned body, hair, morphs), character (face + expressions), models, world (sky, sea, wildlife),
                   levelview (cake-bridge track, gates, finishes), candy.js (procedural dessert textures), post.js (bloom + grade), particles
src/cover.js       marketing capture mode
dist/              committed upload kit: game/, zip, covers/, videos/, SUBMISSION.md
```

## Credits
- three.js (MIT)
- Fonts: Lilita One by Juan Montoreano, Fredoka by Milena Brandão (both SIL Open Font License 1.1, see `public/fonts/`)
- All models, sounds and music are procedurally generated in this codebase.
