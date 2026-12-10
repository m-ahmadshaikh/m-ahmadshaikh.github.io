import { chromium } from 'playwright';
import { mkdir, cp, rm } from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4330';
const storeDir = '/cursor/stores/self/media/v6-spot';
const repoDir = path.resolve('qa/v6-spot');
const zipOut = path.resolve('qa/downloads/v6-spot.zip');

const routes = [
  ['home', '/'],
  ['work', '/work/'],
  ['abel', '/work/abel-fragrance/'],
  ['flooring', '/work/flooring-xtra/'],
  ['pointer', '/work/pointer-hound/'],
  ['woodwrights', '/work/woodwrights/'],
  ['baya-furtex', '/work/baya-furtex-b2b/'],
  ['windsor', '/work/windsor-hardware/'],
  ['halcyon', '/work/halcyon/'],
  ['blunt', '/work/blunt-umbrellas/'],
];

const viewports = [
  { w: 1440, h: 900, label: '1440' },
  { w: 390, h: 844, label: '390' },
];

await rm(storeDir, { recursive: true, force: true });
await rm(repoDir, { recursive: true, force: true });
await mkdir(storeDir, { recursive: true });
await mkdir(repoDir, { recursive: true });
await mkdir(path.dirname(zipOut), { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ reducedMotion: 'reduce' });

for (const vp of viewports) {
  const page = await context.newPage();
  await page.setViewportSize({ width: vp.w, height: vp.h });
  for (const [slug, route] of routes) {
    await page.goto(base + route, { waitUntil: 'networkidle', timeout: 60000 });
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map(
          (img) =>
            img.complete
              ? img.decode?.().catch(() => undefined)
              : new Promise((resolve) => {
                  img.addEventListener('load', () => resolve(), { once: true });
                  img.addEventListener('error', () => resolve(), { once: true });
                }),
        ),
      );
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    const file = `${slug}--${vp.label}--viewport.png`;
    const repoPath = path.join(repoDir, file);
    const storePath = path.join(storeDir, file);
    await page.screenshot({ path: repoPath, fullPage: false });
    await cp(repoPath, storePath);
  }
  await page.close();
}

await browser.close();
await execFileAsync('zip', ['-r', zipOut, '.'], { cwd: repoDir }).catch(() => {});
console.log('spot capture', routes.length * viewports.length, 'shots');