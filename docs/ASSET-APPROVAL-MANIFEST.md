# Asset approval manifest — V5

**Branch:** `portfolio-v5-final-refinement`

## Storefront reference captures (preview branch)

| Slug | Source URL | Files | Status |
|------|------------|-------|--------|
| abel-fragrance | https://www.abelfragrance.com/ | `storefront-desktop`, `storefront-mobile`, `collection`, `pdp`, `hero` | **preview** — Ahmad OK before `main` |
| flooring-xtra | https://www.flooringxtra.co.nz/ | `storefront-desktop`, `storefront-mobile`, `collection`, `stores`, `hero` | **preview** |
| pointer-hound | https://www.pointerandhound.com/ | `pdp`, `storefront-desktop` | **preview** |
| furtex | https://www.furtex.com.au/ | `storefront-desktop`, `storefront-mobile`, `hero` | **preview** |
| windsor-hardware | https://www.windsorhardware.co.nz/ | `storefront-desktop` | **preview** |
| baya | https://www.baya.co.nz/ | `hero` (V4 capture) | **pending** — egress blocked during V5 harvest; re-capture locally |
| woodwrights | Studio Almond OG | `hero` | **authorised*** |
| halcyon | Studio Almond OG | `hero` | **authorised*** |
| blunt-umbrellas | Studio Almond OG | `hero` | **authorised*** (archive case) |

\* Almond-published assets need Ahmad written confirmation (LOCK 06) before production deploy.

## Rules

- Home tiers use **real image files** — no typographic placeholders, no empty `<img>` frames (text-only fallback if missing).
- Pending / preview captures stay on feature branches until reclassified **authorised**.
- Regenerate: `node scripts/harvest-v5-storefronts.mjs` (Abel URL: abelfragrance.com in VM script).