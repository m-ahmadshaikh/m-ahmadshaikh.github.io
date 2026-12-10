# Design system — Portfolio V3 (editorial)

See Project store `/cursor/stores/self/docs/DESIGN-SYSTEM.md` for the full audit narrative. **LOCK items are binding for all contributors.**

## LOCK 01–20

| ID | Lock |
|----|------|
| **LOCK 01** | Public name is **Muhammad Ahmad Bilal** everywhere user-facing (header, footer, title, OG, schema). |
| **LOCK 02** | Positioning: **Shopify theme developer with Studio Almond since 2023** — not generic full-stack or junior React. |
| **LOCK 03** | **No invented metrics**, conversion lifts, or sole ownership of client storefronts. |
| **LOCK 04** | **No fictional product names or pricing UI** as primary case evidence (Haven Linen class). |
| **LOCK 05** | **No abstract demo diagrams** (fake PDP/chrome) where authentic imagery or typographic brand plates are required. |
| **LOCK 06** | **Authentic imagery only** under `public/assets/images/projects/` with `ASSET_CREDITS.md` clearance. |
| **LOCK 07** | **No hotlinked** client or agency CDN assets in production HTML. |
| **LOCK 08** | **No AI-generated fake storefront screenshots.** |
| **LOCK 09** | Case studies are **image-led when cleared**; otherwise **Studio Almond typographic plates**. |
| **LOCK 10** | **Progressive disclosure** — summary + meta first, MDX detail below; avoid text walls on index cards. |
| **LOCK 11** | Homepage IA: hero → positioning → **8 featured** → capabilities → **19-brand inventory** → résumé → contact. |
| **LOCK 12** | Work archive: **featured grid + full client inventory** with deployment status pills. |
| **LOCK 13** | Each of **19 brands** appears in `studioAlmond.ts` with `deployed \| staging \| investigation` status. |
| **LOCK 14** | **Eight featured** case pages minimum (Baya/Furtex flagship, P&H, Abel, Flooring Xtra, Woodwrights, Windsor, Halcyon, BLUNT). |
| **LOCK 15** | Typography: **Hanken Grotesk** UI/body; display scale tokens in `global.css`; accent `#d4f84a` sparingly. |
| **LOCK 16** | Grid: `.shell` container; responsive 1 → 2 → 4 columns for featured work. |
| **LOCK 17** | Résumé: **HTML source** at `/resume/`; PDF must stay aligned or marked legacy until re-exported. |
| **LOCK 18** | SEO: unique titles per route; case pages use `article` + descriptive meta; sitemap excludes legal stubs. |
| **LOCK 19** | **No deploy to `main`** / GitHub Pages without coordinator authorization. |
| **LOCK 20** | QA evidence in `qa/` before claiming visual acceptance (screenshots, Lighthouse, findings log). |

## Tokens

- Colors: `--canvas`, `--surface`, `--ink`, `--accent` (see `src/styles/global.css`)
- Radius: `--radius-card`, `--radius-panel`
- Type: `--text-display`, `--text-headline`, `--text-section`, `--text-lead`