# Tarot Scars

A quiet, local-first tarot application built with React, TypeScript, Vite, and Tailwind CSS. All readings, streaks, card collections, deck bonds, lore unlocks, mentor chats, and community reflections run entirely in the browser using `localStorage`—no backend, database, or API keys are required.

Converted into a clean, standalone GitHub-ready repository with zero external platform scripts or trackers, and bundled with all 44 public-domain **Rider-Waite-Smith (1909)** and **Tarot de Marseille** Major Arcana card illustrations in `public/lore/`.

## Features

- **Card of the day & practice streak** — Daily Major Arcana draw deterministic to the calendar date, daily ritual checklist, and 7-day streak tracker.
- **Three classic deck traditions + rare deck** — Switch seamlessly between **Rider-Waite-Smith**, **Tarot de Marseille**, **Thoth**, and the rare **The Cards of Blasphemy** deck (inspired by the 22 Pathways of *Lord of the Mysteries*).
- **The Cards of Blasphemy unlock system** — Original gothic card illustrations & pathway sigil plates; unlocked strictly one card per week (7 days of opening the app and completing a daily reading).
- **Lord of the Mysteries Pathway & Sequence quiz** — Dedicated **Pathways** tab (`#/pathways`) with an animated cosmic-hall gray-fog transition GIF (`pathways-fog-hall.gif`), an 8-question acting-method quiz across all 22 Pathways and Sequence tiers (`Sequence 9`–`Sequence 4` matched tier, full ladder to `Sequence 0`), saved local result, and a browseable 22-pathway directory.
- **Interactive spreads & reading journal** — Single Insight, Past · Present · Future, Situation · Action · Outcome, Five Card Cross, plus the unlockable **Bond Mirror** spread. Save questions, focus areas, and personal interpretations.
- **Yes / No tarot** — Quick one-card binary divination pull returning a **Yes**, **No**, or **It depends** lean with context, toggleable between traditional meaning + orientation or orientation only.
- **Card library & full deck artwork** — All 88 cards across Rider-Waite-Smith (22 public-domain 1909 plates), Tarot de Marseille (22 historical woodcuts), Thoth (tinted esoteric plates), and **The Cards of Blasphemy** (12 original Victorian-gothic illustrations + 10 crimson-and-gold tinted engravings) render real card artwork.
- **Local offline accounts** — Create, unlock, switch between, or remove local username/password profiles right on your device (salted PBKDF2-SHA256 hashing, works offline and inside the Android app) with separate collections, readings, and chronological **Previous card gains** logs. Cloud backup and Google login are disabled so personal data never leaves the device.
- **Collection, deck bonding & interviews** — Claim a daily card, collect rare gilded copies, bond with a deck to unlock energy recharging, rare-card luck, golden card backs, and a 6-question interactive deck interview.
- **Locked card & lore discovery** — Card artwork, names, pathways, meanings, and all 66 lore essays stay sealed behind locked slots until each card is collected through daily claims, readings, or weekly Blasphemy unlocks.
- **Gypsy AI (1 interpretation/day) & offline guide** — Uses a 3-stage pipeline combining **deterministic SHA-256 seeded state/sampling** (daily lens), **Major Arcana domain rules & retrieval** (elements, journey arcs, reversal ratios, paired card dynamics), and **live AI synthesis** (`POST /api/gypsy-reading` powered by server-side `GEMINI_API_KEY`) to produce one coherent reading per day, with unlimited access to the **Offline guide**.
- **Community board** — Seeded sample reflections plus local posting, likes, and deletion.

- *ALSO GOOGLE LOGIN IS ONLY A PLACEHOLDER IT WILL NOT WORK

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite dev server on port 3000 |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |

## Project Structure

```text
├── .github/workflows/
│   ├── android-apk.yml            # Automated Android APK build & GitHub Release workflow
│   └── deploy.yml                 # GitHub Pages build & deploy workflow
├── public/
│   ├── assets/aistudio/           # App icon, splash GIF, and animated Pathways fog-hall GIF
│   ├── lore/                      # 44 bundled RWS & Marseille card JPEGs
│   └── manifest.webmanifest       # Web app manifest referencing the app icon
├── releases/
│   ├── tarot-scars-v1.6.apk       # Latest installable Android APK (v1.6, debug-signed)
│   ├── tarot-scars-v1.5.apk       # Previous APK archive (legacy legal notices)
│   ├── tarot-scars-v1.4.apk       # Previous APK archive (legacy legal notices)
│   ├── tarot-scars-v1.3.apk       # Earlier APK archive (legacy legal notices)
│   └── tarot-scars-v1.2.apk       # Earlier APK archive (legacy legal notices)
├── scripts/
│   └── install-android-sdk.sh     # Portable JDK 21 & Android SDK installer (no sudo)
├── src/
│   ├── components/                # Layout, TarotCard, DeckPicker, LoreArtwork, ReadingView
│   ├── data/                      # decks.ts, cards.ts, spreads.ts, lore.ts
│   ├── lib/                       # storage.ts, arcana.ts, collection.ts, mentor.ts, dates.ts
│   ├── pages/                     # 12 route views connected via hash routing
│   ├── App.tsx                    # Hash router (static & GitHub Pages compatible)
│   ├── index.css                  # Tailwind v4 theme tokens & animations
│   ├── main.tsx
│   └── types.ts
├── .env.example
├── .gitignore
├── capacitor.config.json          # Android packaging config (app ID, name, theme color)
├── index.html
├── LICENSE
├── package.json
└── vite.config.ts
```

## Deploying to GitHub Pages

The app uses hash routing (`#/reading`, `#/cards`, etc.) and `import.meta.env.BASE_URL` for bundled artwork so it works out of the box on any static host or GitHub Pages subpath.

1. Push this repository to GitHub on the `main` branch.
2. In your repository settings, go to **Pages** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow builds with the repository subpath (`--base=/<repo>/`) and publishes `dist/` automatically.

## Android Download (APK)

Pre-built, verified Android APKs (`com.tarotscars.app`, API 23–35) are included directly in the repository:

> **Legal Notice Conflict Warning:** Previous APK versions (`v1.5` and earlier) are kept strictly for archive/reference purposes and **will have conflict issues because of legal notice updates** (they do not include the v2026.2 Terms/EULA, consent prompt, locked-down privacy policy, Store Privacy Forms, Google/Apple independence notice, AI/crisis notices, or updated MIT/OSS license attributions). For current use, please install **v1.6**.

- **Latest:** **[Download `tarot-scars-v1.6.apk`](./releases/tarot-scars-v1.6.apk)** (v1.6, `versionCode 7`, debug-signed — adds v2026.2 legal/EULA & OS permissions center, locked-down zero-collection privacy rules, standalone `privacy.html` & `terms.html`, monochrome notification bar icon `ic_stat_tarot_scars`, Profile **Settings** for themes/backgrounds/avatars, and **Contact us** tab)
- **Previous (legacy notices — may conflict):** **[Download `tarot-scars-v1.5.apk`](./releases/tarot-scars-v1.5.apk)** (v1.5, ~25 MB, debug-signed — offline local username/password accounts and locked card/lore discovery; predates v2026.2 legal updates)
- **Previous (legacy notices — may conflict):** **[Download `tarot-scars-v1.4.apk`](./releases/tarot-scars-v1.4.apk)** (v1.4, ~25 MB, debug-signed — animated Pathways cosmic-hall GIF and daily 3-stage Gypsy AI pipeline; predates v2026.2 legal updates)
- **Earlier (legacy notices — may conflict):** **[Download `tarot-scars-v1.3.apk`](./releases/tarot-scars-v1.3.apk)** (v1.3, ~23 MB, debug-signed — Gypsy AI reading panel & full 88-card artwork; predates v2026.2 legal updates)
- **Archive (legacy notices — may conflict):** **[Download `tarot-scars-v1.2.apk`](./releases/tarot-scars-v1.2.apk)** (v1.2, ~23 MB, debug-signed — prior build preserved for archive; predates v2026.2 legal updates)

### Automated GitHub Actions Builds

This repository also includes a Capacitor configuration (`capacitor.config.json`) and a GitHub Actions workflow (`.github/workflows/android-apk.yml`) that rebuilds `tarot-scars.apk` with your app icon and `#15112b` theme color every time you push to `main` (or run **Actions → Build Android APK → Run workflow**).

1. In **Settings → Actions → General**, ensure **Workflow permissions** is set to **Read and write permissions**.
2. Once the workflow completes, download the latest **`tarot-scars.apk`** from the repository's **Releases** page (`android-latest`) or from the workflow run's **Artifacts**.

### Local Portable JDK & Android SDK

To install a portable Temurin JDK 21 and Android SDK command-line tools without root access:

```bash
./scripts/install-android-sdk.sh
```

> Note: Debug APKs are intended for sideloading. For Google Play Store distribution, generate a signed release keystore and build with `./gradlew assembleRelease` or `bundleRelease`.

## Artwork & License

| Splash Screen | Previous Preview | Updated Layout Preview |
| --- | --- | --- |
| <img src="./public/assets/aistudio/terot-scars-splash_63dac714.gif" alt="Tarot Scars animated splash screen" width="200" /> | <img src="./public/assets/aistudio/Screenshot_2026-12-29_101959_c128bc4c.png" alt="Tarot Scars previous preview" width="320" /> | <img src="./public/assets/aistudio/Screenshot_2026-12-29_124418_433c58ff.png" alt="Tarot Scars updated home layout preview" width="320" /> |

- Original application code, designs, graphics, and text are proprietary (see **Legal Notice** below); third-party open-source components remain under the **MIT License** (see `LICENSE`).
- Bundled 1909 Rider-Waite-Smith and historical Tarot de Marseille Major Arcana illustrations are in the public domain.

## Privacy & Data Access

- Cloud database rules deny all reads and writes (`allow read, write: if false;`), and all cloud sync functions are disabled so user profiles, card collections, journal entries, and readings stay strictly on each user's device.
- Optional live **Gypsy AI** requests do not store questions, replies, or card spreads on the server (`store: false`); the server retains only a one-way SHA-256 daily-limit hash in memory to enforce the once-per-day quota.

## Legal Notice

This app is not affiliated with the creators of **THE LORD OF THE MYSTERIES** franchise and is in no way making profit on this app. It is a fun build concept and is not remaking anyone's current or past projects. Made strictly with AI and edited from similar services (2025).

Copyright (c) 2026 Steven Thorpe. All rights reserved.
This application ("App") and all original source code, designs, graphics, text, and other materials created by Steven Thorpe are proprietary and protected by copyright law.
No person or entity may copy, reproduce, modify, distribute, publish, sublicense, sell, or create derivative works from the App, in whole or in part, without the prior written permission of Steven Thorpe.
Third-Party Open-Source Software:
This App includes third-party software licensed under the MIT License. Those third-party components remain the property of their respective copyright holders and are governed solely by the MIT License terms reproduced below, not by the restrictions above.

```text
MIT License

Copyright (c) 2026 Tarot Scars Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
