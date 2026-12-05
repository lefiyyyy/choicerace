# Belly Blitz: CrazyGames submission kit

Minden, ami a feltöltéshez kell, ebben a `dist/` mappában van:

| Fájl / mappa | Mire való |
| --- | --- |
| `belly-blitz-crazygames.zip` | **Ezt töltsd fel játékfájlként** (az `index.html` a zip gyökerében van; 8 fájl, kb. 0,27 MB). |
| `game/` | Ugyanez kicsomagolva (ha a portál mappát kér, vagy helyben tesztelnél). |
| `covers/cover-landscape-1920x1080.png` | Landscape cover (16:9) |
| `covers/cover-portrait-800x1200.png` | Portrait cover (2:3) |
| `covers/cover-square-800x800.png` | Square cover (1:1) |
| `videos/preview-landscape-1920x1080.mp4` | Landscape preview videó (18 s, hang nélkül) |
| `videos/preview-portrait-1080x1620.mp4` | Portrait preview videó, 2:3 (18 s, hang nélkül) |

## Űrlap beállítások

- **Progress Save:** ON (a játék a CrazyGames Data modult használja)
- **Orientation:** landscape és portrait is támogatott (desktopon landscape)
- **Ads:** Basic Launchnál nincs reklám (kódban kikapcsolva: `CONFIG.ADS_ENABLED = false`)
- **Language:** English

---

## Category*

```
Casual
```

## Tags* (max. 5)

```
Running, 3D, Hypercasual, Food, Funny
```

Ha valamelyik nincs a listában, ezek közül válassz helyette: `Girl`, `Cute`, `Obstacle`, `Collect`, `Boys`.

## Description* (no HTML; markdown toolbar is fine)

```
**Eat, choose, SMASH!** In Belly Blitz every level wants a different body. Gobble burgers to grow into an absolute unit, munch veggies to slim down, and pick the right gates on a winding cake bridge over a sparkling sea, with dolphins jumping beside you.

### How to play
- Steer left and right to grab food: junk food makes you **bigger**, veggies make you **slimmer**.
- Run through green gates to boost your weight and dodge the red ones.
- Check the goal at the start. Each level ends with a different finish:
  - **Get big:** body-slam through rainbow walls for up to x10 coins.
  - **Get slim:** squeeze through tiny jelly doors.
  - **Hit the weight:** land on the giant scale for a PERFECT bonus.
  - **Sumo boss:** outweigh the boss, then mash to push him into the sea!

### Features
- A runner that really changes shape, from skinny twig to COLOSSAL, and reacts to everything: she grins at burgers, crunches broccoli, cheers at good gates and gasps at bad ones.
- A candy world: biscuit-tile cake bridges with dripping icing, candy-cane rails, lollipops and a giant sprinkle-donut finish.
- Bends, hills, wiggles, beach balls, hammers, hoverboards, ramps and Snack Fever mode.
- Collect keys to open the Key Room and pick 3 of 9 chests.
- Level chests, a free chest every 2 hours, daily rewards, a lucky wheel and daily missions.
- Unlock 14 runners, 12 hats and 9 outfit colors, plus upgrades.
- Five tasty worlds (Candy Coast, Sunset Pier, Neon Night, Frosty Treats and Cosmic Diner) and endless levels.
- An original, catchy soundtrack.
- NONSTOP mode chains straight into the next level.
```

## Controls*

```
Mouse: click and drag left/right to steer.
Keyboard: Left/Right arrow keys or A/D to steer, Space to start and to mash in boss fights, P to pause.
Touch: hold and drag to steer, tap fast in boss fights.
```

---

## Újragenerálás

```bash
npm install
npm run package   # -> dist/game/ + dist/belly-blitz-crazygames.zip
npm run serve     # http://localhost:8080 (a dist/game mappát szolgálja ki)
```
