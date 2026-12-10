# Asset approval manifest

**Branch:** `portfolio-v4-editorial-imagery` · Updated after V4 QA pass.

## Authorised (Almond public case study OG → `public/assets/images/projects/{slug}/hero.{webp,avif}`)

| Slug | Almond page | Ahmad portfolio reuse |
|------|-------------|------------------------|
| abel-fragrance | [work/abel](https://www.almond.studio/work/abel) | **Pending** written confirmation (LOCK 06) |
| flooring-xtra | [work/flooring-xtra](https://www.almond.studio/work/flooring-xtra) | **Pending** confirmation |
| woodwrights | [work/woodwrights](https://www.almond.studio/work/woodwrights) | **Pending** confirmation |
| halcyon | [work/halcyon](https://www.almond.studio/work/halcyon) | **Pending** confirmation |

These are **implemented in the build** as the only almond-sourced hero tier for flagships Abel + Flooring and featured/selected almond-backed cases.

## Pending (storefront / harvest — preview branch in `public/`; do not ship to `main` until reclassified)

| Slug | Source URL | Notes |
|------|------------|-------|
| baya | Furtex collection capture | Commerce engineering tier only |
| furtex | https://furtex.com.au/ | Shared case with Baya |
| pointer-hound | https://pointerandhound.com/ | Product experience tier |
| windsor-hardware | https://windsorhardware.co.nz/ | Selected tier |
| blunt-umbrellas | Almond viewport harvest (low-res) | Archive case page only — re-harvest needed |

Private review copies (when captured): `private-assets/review-captures/` (gitignored).

## Reject

Entries with failed network capture remain documented in `docs/asset-manifest.json` history.

## Usage rules

- Home **primary/secondary/featured/selected** → must use image files above, never typographic plates.
- Status / deployment badges → **case studies only**.
- Regenerate: `node scripts/harvest-v4-assets.mjs`