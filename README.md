# Tarot Scars

A quiet, local-first tarot application built with React, TypeScript, Vite, and Tailwind CSS. All readings, streaks, card collections, deck bonds, lore unlocks, mentor chats, and community reflections run entirely in the browser using `localStorage`—no backend, database, or API keys are required.

Converted into a clean, standalone GitHub-ready repository with zero external platform scripts or trackers, and bundled with all 44 public-domain **Rider-Waite-Smith (1909)** and **Tarot de Marseille** Major Arcana card illustrations in `public/lore/`.

## Features

- **Card of the day & practice streak** — Daily Major Arcana draw deterministic to the calendar date, daily ritual checklist, and 7-day streak tracker.
- **Three classic deck traditions** — Switch seamlessly between **Rider-Waite-Smith**, **Tarot de Marseille**, and **Thoth** (22 Major Arcana × 3 traditions = 66 card variants).
- **Interactive spreads & reading journal** — Single Insight, Past · Present · Future, Situation · Action · Outcome, Five Card Cross, plus the unlockable **Bond Mirror** spread. Save questions, focus areas, and personal interpretations.
- **Card library** — Browse all 22 Major Arcana across traditions with upright cues, reversed meanings, and symbolic descriptions.
- **Collection, deck bonding & interviews** — Claim a daily card, collect rare gilded copies, bond with a deck to unlock energy recharging, rare-card luck, golden card backs, and a 6-question interactive deck interview.
- **Lore archive** — Unlock 66 card lore essays and bundled public-domain artwork as you collect cards.
- **Local Tarot Mentor** — Deterministic, offline guide powered directly by the app's own card meanings (with crisis safety handling).
- **Community board** — Seeded sample reflections plus local posting, likes, and deletion.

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
├── .github/workflows/deploy.yml   # GitHub Pages build & deploy workflow
├── public/
│   ├── assets/aistudio/           # App icon (1024x1024) & animated splash screen GIF
│   ├── lore/                      # 44 bundled RWS & Marseille card JPEGs
│   └── manifest.webmanifest       # Web app manifest referencing the app icon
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

## Artwork & License

| Splash Screen | App Preview |
| --- | --- |
| <img src="./public/assets/aistudio/terot-scars-splash_63dac714.gif" alt="Tarot Scars animated splash screen" width="220" /> | <img src="./public/assets/aistudio/Screenshot_2026-12-29_101959_c128bc4c.png" alt="Tarot Scars app preview" width="520" /> |

- Application code is released under the **MIT License** (see `LICENSE`).
- Bundled 1909 Rider-Waite-Smith and historical Tarot de Marseille Major Arcana illustrations are in the public domain.

