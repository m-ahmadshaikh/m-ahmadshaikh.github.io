# QA findings — Portfolio V4 (`portfolio-v4-editorial-imagery`)

**Preview:** `http://127.0.0.1:4330` (after `npm run build && npm run preview -- --port 4330`)  
**Date:** 10 Dec 2026 (PKT)

## Accessibility — @axe-core/playwright

| Route | Result |
|-------|--------|
| `/` | **0 violations** |
| `/work/` | **0 violations** |
| `/resume/` | **0 violations** |
| `/work/baya-furtex-b2b/` | **0 violations** |
| `/work/abel-fragrance/` | **0 violations** |

Command: `PREVIEW_URL=http://127.0.0.1:4330 npm run test:a11y`

## Lighthouse (homepage)

| Category | Score |
|----------|------:|
| Performance | 99 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Raw: `qa/lighthouse-v4-home.json`

## Visual regression captures

- **Store:** `/cursor/stores/self/media/v4/` — 60 PNGs (6 routes × 5 widths × full + viewport)
- **Repo:** `qa/after-v4/` — same set

Widths: 1440, 1280, 768, **390**, **320** (native viewport, not scaled).

## Imagery vs manifest

| Tier | Asset quality |
|------|----------------|
| Abel / Flooring flagships | Almond-derived `hero.webp` (80–130KB) — meaningful covers |
| Almond OG tier | woodwrights, halcyon authorised |
| Storefront pending | baya, furtex, pointer-hound, windsor — preview copies in `public/`; manifest status **pending** until Ahmad OK |
| BLUNT | Small harvest (archive case only) — **pending** refresh |

No typographic placeholder finals on home tiers.

## Résumé PDF

- Generated via `node scripts/generate-resume-pdf.mjs` → `public/resume.pdf` (~130KB)
- Content reflects Abel/Flooring hierarchy in experience paragraph

## Honest visual rubric

| Criterion | /10 | Notes |
|-----------|----:|-------|
| Ownership hierarchy | 9 | Abel + Flooring lead; Baya/Furtex demoted |
| Flagship imagery | 7 | Abel/Flooring strong; pending shots weaker |
| Editorial composition | 8 | Reduced chrome; image-led grid |
| Copy honesty | 9 | Involvement types + case-only status |
| Mobile 390/320 | 8 | Captures OK; selected grid 2-col |
| a11y automated | 9 | axe 0 violations on 5 routes |
| Asset legal clarity | 6 | Pending storefront + Almond reuse |
| Résumé parity | 8 | HTML + PDF aligned |
| Performance | 9 | Lighthouse 99 perf |
| Deploy readiness | 5 | Manifest blockers remain |

**Total: 78 / 100** (honest; 85+ blocked on **authorised** asset sign-off and BLUNT/shop image quality).

## Open blockers

1. Ahmad confirmation for Almond OG + storefront reference captures (`docs/ASSET-APPROVAL-MANIFEST.md`).
2. Do not deploy `main` without reclassifying **pending** assets.