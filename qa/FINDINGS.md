# QA findings — Portfolio V6 release (`portfolio-v6-corrective-qa`)

**Preview:** `npm run build && npm run preview -- --port 4330`  
**Run date:** 10 Dec 2026 (Asia/Karachi)  
**Evidence:** `qa/v6-release/`, `qa/downloads/v6-release.zip`, `/cursor/stores/self/media/v6-release/`

## Automated tests (this run)

| Check | Result |
|-------|--------|
| `npx playwright test --project=chromium` — axe + image specs | **36/36 passed** |
| `npx playwright test` — all browser projects | **Failed** — Firefox dark axe color-contrast on header mail CTA; WebKit launch unavailable |
| `node scripts/qa-v6-release.mjs` | JSON → `qa/v6-release-check.json` |
| Horizontal overflow (11 routes @ default viewport) | **0 routes** |
| Console `error` on navigation (11 routes) | **0** |
| Broken `<img>` (`naturalWidth === 0`) on 11 routes | **0 routes** |
| SEO title + description + canonical on 11 routes | **Present** |
| Skip link receives first Tab on `/` | **Pass** |
| Mobile nav dialog + open control @ 390×844 | **Present** |
| Mobile legal pages @ 390 (`/privacy/`, `/terms/`, `/cookies/`) | **H1 present, no overflow** |
| `prefers-reduced-motion: reduce` in Playwright/capture | **Used** |
| Dark mode full-page captures | **All non-legal routes @ 1440** (`scripts/capture-v6-release.mjs`) |

## Full-page archive

| Item | Value |
|------|--------|
| Routes | 14 public |
| Widths | 320, 390, 768, 1280, 1440 |
| Files in store | **69** PNGs (legal pages 1440 only; dark variants @ 1440 for 11 routes) |
| Zip | `qa/downloads/v6-release.zip` |

## Résumé PDF

| Check | Result |
|-------|--------|
| `public/resume.pdf` after `npm run resume:pdf` | **Yes** (~122 KB) |
| Playwright `page.goto('/resume.pdf')` in qa script | **Download triggered** (logged as failed request; file stat OK) |
| Education on HTML | **Section hidden** — empty verified list |
| PDF vs HTML automation | **Not byte-compared** |

## Not run / not passing

| Item | Status |
|------|--------|
| Lighthouse | **Not executed** |
| Firefox/WebKit full axe matrix green | **No** (see above) |
| Manual keyboard mobile menu walk | **Not executed** |
| Full internal link crawl | **Not executed** |
| Production GitHub Pages deploy | **N/A — no deploy** |

## Release corrections verified

| Item | Method |
|------|--------|
| Abel/Flooring H1 > summary @ 1440 | Computed styles via Playwright |
| Home/work compact text grouping | Visual in `home--1440--full.png`, `work--1440--full.png` |
| Pointer duplicate intro removed | Content review + case capture |
| About/Contact/Expertise headings | Component CSS + home captures |

## Asset manifest

See `docs/asset-manifest-v6.json` (unchanged this pass unless assets re-harvested).