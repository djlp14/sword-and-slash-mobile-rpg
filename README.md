# Bladebound: a sword-and-slash mobile RPG

An original 8-bit pixel action RPG for phones and desktop browsers. Each version is one HTML file, drawn on a canvas, and needs no game engine.

## What's in the game

- **Five classes**, each with its own weapons, look, perk and five skills:

  | Class | Weapons | Perk |
  |---|---|---|
  | Knight | sword, axe, spear | extra HP and defense |
  | Mage | staff, wand, tome | skills charge faster |
  | Archer | shortbow, longbow, crossbow | faster movement, more crits |
  | Mechanic | wrench, blaster, hand cannon | a combat drone |
  | Assassin | dagger, katana, throwing knives | more crits and dodge |

- **Levels:** three zones of four levels each. The third level of each zone is an elite fight and the fourth a boss fight. You earn up to 3 stars per level, and after the last zone the map repeats at a harder difficulty.
- **Skills:** you get a skill point every time you level up. Spend it on your class's active skills, which you put on two skill buttons, or on six passive bonuses.
- **Loot:** weapons, armor and trinkets in five rarities (Common to Legendary), some with bonus effects. Manage them in the armory and spend gold at the camp shop.
- **Controls:** touch (drag to move, on-screen buttons) or keyboard (WASD move · J attack · K dash · L / I skills · Q potion).

## Two versions

| Folder | Runs where | Sign-in and saving |
|---|---|---|
| [`artifact/`](artifact/) | As a Claude artifact | Guest mode saves on the device. Signing in uses the player's Claude account and saves to Claude's storage. |
| [`web/`](web/) | On your own website: GitHub Pages or Firebase Hosting | Guest mode, **Sign in with Google** and **Sign in with Apple**, with cloud saves in Firestore. See [`web/SETUP.md`](web/SETUP.md). |

To play locally, open either `index.html` in a browser. Guest mode works offline. Sign-in only works where each version is meant to run.

## GitHub Pages

Every push to `main` that changes `web/` builds the web version and publishes it to **https://djlp14.github.io/sword-and-slash-mobile-rpg/** through [`.github/workflows/pages.yml`](.github/workflows/pages.yml). You can also start it by hand from the Actions tab.

Before the first run, turn Pages on once under **Settings → Pages → Source: GitHub Actions**. Guest mode works straight away. For Google and Apple sign-in, follow the GitHub Pages section of [`web/SETUP.md`](web/SETUP.md).

## Building and uploading the web version to Firebase Hosting

```bash
cd web
npm install
npm run deploy   # builds public/cloud.js and uploads to Firebase
```

Paste your Firebase web settings into `web/public/firebase-config.js` first. These settings are not secrets. Never commit the Apple `.p8` key file; `.gitignore` excludes it.
