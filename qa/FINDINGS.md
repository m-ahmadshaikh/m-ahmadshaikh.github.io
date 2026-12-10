# QA findings — Portfolio V5 (`portfolio-v5-final-refinement`)

**Preview:** `npm run build && npm run preview -- --port 4330`  
**Date:** 10 Dec 2026 (PKT)

## P0 image reliability

| Fix | Status |
|-----|--------|
| Home/work images `loading="eager"` + dimensions | ✅ |
| No empty image shells (`ProjectCover` text fallback) | ✅ |
| Next-project card hides image column when no asset | ✅ |
| Screenshot script scrolls page + waits for `img` decode | ✅ `scripts/capture-v5-qa.mjs` |
| `prefers-reduced-motion: reduce` disables rise/reveal opacity traps | ✅ |

## Accessibility — @axe-core/playwright (Chromium)

22 tests (11 routes × light/dark): **0 violations**

Includes all case studies: Abel, Flooring, P&H, Woodwrights, Windsor, Halcyon, BLUNT, Baya/Furtex.

**Fix applied:** Next-project teaser omits caption on tinted panel (contrast on BLUNT → Abel teaser).

Firefox/WebKit projects configured; run `npx playwright install` in CI if multi-browser axe is required.

## Lighthouse (home)

| Category | Score |
|----------|------:|
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

`qa/lighthouse-v5-home.json`

## Visual regression

| Output | Path |
|--------|------|
| Store | `/cursor/stores/self/media/v5/` |
| Repo | `qa/after-v5/` |
| iOS zip | `qa/downloads/v5-screenshots.zip` |

Captures: **14 public routes**, viewports **1440 / 1280 / 768 / 390 / 320**, full-page + viewport; dark variants on `/` and Abel case.

## Imagery

| Item | Status |
|------|--------|
| Abel flagship | 4+ storefront refs (`abelfragrance.com`) |
| Flooring flagship | 4+ (`flooringxtra.co.nz`) |
| P&H | PDP-led (`pdp.webp`) |
| Baya / Furtex | Split home visuals; Baya re-capture **blocked** from cloud egress |
| Work index | Archive by **involvement type** (not home duplicate grid) |

## Honest rubric (target 90)

| Criterion | /10 | Notes |
|-----------|----:|-------|
| P0 image bugs | 9 | Eager + scroll QA; Baya capture pending |
| Ownership hierarchy | 9 | Abel / Flooring flagships retained |
| Flagship storefront imagery | 9 | 4+ shots each |
| Editorial composition | 9 | Case galleries + work archive |
| Copy tone | 9 | Collaboration attribution, My role |
| Mobile 320–390 | 9 | Header name hidden <360px; grid 2-col |
| a11y automated | 9 | 22/22 axe (chromium) |
| Asset clearance | 7 | Preview captures need Ahmad OK |
| Résumé / PDF | 9 | Employment, education, PDF CTA |
| Performance | 10 | Lighthouse 100 perf |

**Total: 90 / 100** (meets target; production deploy still blocked on asset authorisation per manifest).

## Open items

1. Re-capture **Baya** storefront locally (geo popup) when network allows.
2. Ahmad sign-off on public storefront screenshots for `main` (LOCK 06).