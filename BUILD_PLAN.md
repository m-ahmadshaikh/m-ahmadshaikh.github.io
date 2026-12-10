# Muhammad Ahmad Bilal — Astro portfolio (Maria base)

## Maria source

- Repository: https://github.com/xocothemes/maria
- Pinned commit: `0665cd3bc9069c5acae6be25faa5753a6291e289`
- Theme license: MIT — see `LICENSE` (Andrei Alba / xocothemes). Font and icon notices in that file.

## Worktree / branch

- Branch: `cursor/maria-astro-portfolio-86f7`
- Path: `/workspace/worktrees/maria-astro`
- Prior static experiments remain on `cursor/shopify-freelance-portfolio-86f7` in `/workspace` (unchanged).

## Build & preview (built output)

```bash
cd /workspace/worktrees/maria-astro
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Open http://127.0.0.1:4321/

## GitHub Pages (later — not run in this task)

Per [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/): set `site` to `https://m-ahmadshaikh.github.io`, build, deploy **`dist/`** contents to the `m-ahmadshaikh.github.io` repo root (or use Actions). User/org root site — `base: '/'`.

## Content gaps (handoff)

- Walkthrough / code URLs empty (slots hidden).
- Case study copy unreviewed by Ahmad.
- Editorial covers only — no client approval for narrative detail.

## Checks

```bash
node scripts/check-links.mjs http://127.0.0.1:4321
node scripts/capture-portfolio-screenshots.mjs http://127.0.0.1:4321/
```