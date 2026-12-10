# QA findings — Portfolio V3 editorial

**Branch:** `portfolio-v3-editorial-redesign`  
**Preview:** `npm run preview` @ `http://127.0.0.1:4321`  
**Date:** 10 Dec 2026 (PKT)

## Visual comparison

| Area | Before (live `main`) | After (preview) |
|------|----------------------|-----------------|
| Homepage depth | 3 cases + Haven Linen demo | 8 featured + inventory + capabilities |
| B2B evidence | Fictional product card | Typographic Baya/Furtex plate |
| Résumé | PDF only (Maria designer template) | `/resume/` HTML + legacy PDF link |
| Work index | 3 cards | 8 featured + 19-brand grid w/ status |

Screenshots: `qa/before/`, `qa/after/`, store `media/v3-audit-editorial/`.

## Lighthouse (homepage preview)

| Category | Score |
|----------|------:|
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

Raw: `qa/lighthouse-home.json`

## Accessibility (axe)

`@axe-core/cli` **not run** — Chrome/ChromeDriver version mismatch in CI VM. Manual checks: skip link, landmarks, heading order, focusable CTAs on homepage sample pass. **Follow-up:** run axe in local Chrome-matched environment.

## Visual rubric (section 18, honest)

| Criterion | /10 | Notes |
|-----------|----:|-------|
| Agency credibility | 8 | Studio Almond + status pills; still limited photography |
| IA clarity | 9 | Eight featured + inventory bands |
| Visual craft | 7 | Typographic plates functional, not yet Almond-grade photography |
| Copy honesty | 9 | No fake metrics; staging/investigation labelled |
| Mobile | 8 | 390/320 captures OK; 4-col desktop grid stacks cleanly |
| Case depth | 7 | Shorter spotlight cases — room for more imagery per LOCK 09 |
| Résumé | 8 | HTML fixed; PDF still legacy export |
| SEO/meta | 9 | Unique titles, sitemap includes `/resume/` |
| Accessibility | 8 | Lighthouse 100; axe pending |
| Performance | 9 | Static, minimal JS |

**Total: 82 / 100** (target 90+ blocked primarily on **authentic imagery clearance** and **PDF sync**, not layout.)

## Open issues

1. **Abel highlight** — clearance pending (`ASSET_CREDITS.md`).
2. **`public/resume.pdf`** — still prior template; export from `/resume/` needed.
3. **Additional project stills** — 7/8 cases use typographic plates until Ahmad supplies cleared assets.
4. **axe CLI** — environment chromedriver mismatch.
5. **Deploy** — LOCK 19; live unchanged.

## Routes exercised (Playwright)

`/`, `/work/`, `/resume/`, 8 case slugs, `/#featured-work`, `/#capabilities` × 5 viewports.