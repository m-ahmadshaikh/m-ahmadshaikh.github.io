# QA findings — Portfolio V6 final (`portfolio-v6-corrective-qa`)

**Preview:** `npm run build && npm run preview -- --port 4330`  
**Run date:** 10 Dec 2026 (Asia/Karachi)  
**Evidence:** `qa/v6-final/`, `qa/downloads/v6-final.zip`, `/cursor/stores/self/media/v6-final/`

## Automated tests (this run)

| Check | Result |
|-------|--------|
| `@playwright/test` (`npm run test:a11y`) — axe + image specs, Chromium/Firefox/WebKit | **65/65 passed** |
| Horizontal overflow (11 routes @ 1280×800) | **0 routes** |
| Console `error` on navigation (11 routes) | **0** |
| Broken `<img>` (`naturalWidth === 0`) on 11 routes | **0 routes** |
| SEO title + description + canonical on 11 routes | **Present on all sampled routes** |
| Skip link receives first Tab on `/` | **Pass** |
| Mobile nav dialog + open control @ 390×844 | **Present** |
| `prefers-reduced-motion: reduce` in capture/Playwright context | **Used** |
| Dark mode full-page captures | **`/` and `/work/abel-fragrance/`** @ each width |

## Full-page archive

| Item | Value |
|------|--------|
| Routes | 14 public (`/`, `/work/`, `/resume/`, 8 cases, privacy, terms, cookies) |
| Widths | 320, 390, 768, 1280, 1440 |
| Files in store | **68** PNGs (legal pages 1440 only; home + Abel include `--dark` variants) |
| Zip | `qa/downloads/v6-final.zip` (~34 MB) |

Capture script: `scripts/capture-v6-final.mjs` (networkidle, scroll + image decode).

## Résumé PDF

| Check | Result |
|-------|--------|
| `public/resume.pdf` on disk after `npm run resume:pdf` | **Yes** (~141 KB, regenerated this run) |
| Playwright `page.goto('/resume.pdf')` | **Download triggered** (not counted as HTTP failure in browser QA) |
| Résumé HTML caution copy vs PDF | **Not byte-compared** — HTML still notes items awaiting Ahmad confirmation (`src/config/resume.ts`) |

## Not run (this pass)

| Item | Status |
|------|--------|
| Lighthouse CI / scores | **Not executed** |
| Manual keyboard walk through mobile menu open/close | **Not executed** (axe + DOM presence only) |
| Every internal link crawl | **Not executed** |
| Production GitHub Pages deploy smoke | **N/A — no deploy** |

## Regression spot-check (visual, coordinator archive)

| Regression | Spot-check |
|------------|------------|
| Work index Abel + Flooring images | **Pass** in `work--1440--full.png` |
| Flooring logo in thumbnail crop | **`object-position: top`** on Flooring visuals |
| Halcyon Day popup | **Pass** — single M80 frame in `halcyon--1440--full.png` |
| P&H / Baya text-led (no popup captures) | **Pass** on work index full-page |
| Empty image shells on cases with assets | **Automated image spec pass** |
| BLUNT on work index | **Fixed** — `WorkArchive` now resolves `archiveVisuals` via `visualForProjectId` |

## Asset manifest

Authorised Almond reuse documented in `docs/asset-manifest-v6.json` and `docs/ASSET-APPROVAL-MANIFEST.md` (unchanged this pass unless coordinator updates).