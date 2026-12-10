# Asset approval manifest

**Branch:** `portfolio-v4-editorial-imagery` · **Hierarchy:** Abel (primary) · Flooring Xtra (secondary flagships)

## Flagship imagery research

| Project | Almond case | Public storefront | Production asset |
|---------|-------------|-------------------|------------------|
| **Abel Fragrance** | [almond.studio/work/abel](https://www.almond.studio/work/abel) — OG thumb + case frames | [labelfragrance.com](https://labelfragrance.com) (verify) | `public/assets/images/projects/abel-fragrance/hero.{webp,avif}` — **authorised** (Almond OG); portfolio reuse **pending Ahmad** |
| **Flooring Xtra** | [almond.studio/work/flooring-xtra](https://www.almond.studio/work/flooring-xtra) — OG thumb | [flooringxtra.co.nz](https://www.flooringxtra.co.nz) | `public/assets/images/projects/flooring-xtra/hero.{webp,avif}` — **authorised** (Almond OG) |

## All featured / selected visuals

| Slug | Source | Status | Public path |
|------|--------|--------|-------------|
| abel-fragrance | Studio Almond OG | authorised* | `abel-fragrance/` |
| flooring-xtra | Studio Almond OG | authorised* | `flooring-xtra/` |
| pointer-hound | `pointerandhound.com` capture | **pending** | `pointer-hound/` (preview only) |
| woodwrights | Studio Almond OG | authorised* | `woodwrights/` |
| baya | Furtex collection capture | **pending** | `baya/` |
| furtex | `furtex.com.au` capture | **pending** | `furtex/` |
| windsor-hardware | `windsorhardware.co.nz` capture | **pending** | `windsor-hardware/` |
| halcyon | Studio Almond OG | authorised* | `halcyon/` |
| blunt-umbrellas | Studio Almond viewport harvest | **pending** | `blunt-umbrellas/` (archive tier — case page only) |

\* Almond-published assets still need **Ahmad confirmation** before `main` deploy (LOCK 06).

**Pending** assets must not ship to production until reclassified; V4 preview branch may include them for art-direction review.

Regenerate: `node scripts/harvest-v4-assets.mjs` · Review captures: `private-assets/review-captures/` (gitignored).