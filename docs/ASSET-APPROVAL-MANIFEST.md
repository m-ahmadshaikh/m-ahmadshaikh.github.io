# Asset approval manifest — V6 (corrective)

**Permission:** Ahmad authorized Almond portfolio reuse **2026-12-10** for published frames from https://www.almond.studio/work/* — local `webp`/`avif` only, no hotlinks.

| Brand / slug | Almond source | Replaced defective captures |
|--------------|---------------|---------------------------|
| abel-fragrance | `/work/abel` | Storefront popups, cookie mobile, broken gallery slots |
| flooring-xtra | `/work/flooring-xtra` | 404 directory shot, duplicate homepage frames |
| blunt-umbrellas | `/work/blunt-umbrellas` | 404 case/archive/next-card |
| halcyon | `/work/halcyon` | Weak hero; next-card teaser uses BLUNT fix |
| woodwrights | `/work/woodwrights` | Refreshed hero |

**Machine log:** `docs/asset-manifest-v6.json` (per-file `imageSrc`, `permission`, `inspection`).

**Still not Almond-sourced (unverified storefront):** pointer-hound (`pdp` + duplicated `collection`), baya (`hero`), furtex (`storefront-desktop`), windsor (`storefront-desktop`). No almond.studio case pages for these brands — revisit when Ahmad supplies assets or approves captures.

Regenerate Almond set: `node scripts/fetch-almond-authorized.mjs`