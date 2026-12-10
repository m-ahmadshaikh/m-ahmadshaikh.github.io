/**
 * V5 QA captures: scroll + decode, zip for iOS review.
 * PREVIEW_URL=http://127.0.0.1:4330 node scripts/capture-v5-qa.mjs
 */
import { chromium } from 'playwright';
import { mkdir, cp } from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4330';
const repoDir = path.resolve('qa/after-v5');
const storeDir = process.env.V5_MEDIA || '/cursor/stores/self/media/v5';
const zipOut = path.resolve('qa/downloads/v5-screenshots.zip');

const routes = [
  '/',
  '/work/',
  '/resume/',
  '/work/abel-fragrance/',
  '/work/flooring-xtra/',
  '/work/pointer-hound/',
  '/work/woodwrights/',
  '/work/windsor-hardware/',
  '/work/halcyon/',
  '/work/blunt-umbrellas/',
  '/work/baya-furtex-b2b/',
  '/privacy/',
  '/terms/',
  '/cookies/',
];

const viewports = [
  { w: 1440, h: 900, label: '1440x900' },
  { w: 1280, h: 800, label: '1280x800' },
  { w: 768, h: 1024, label: '768x1024' },
  { w: 390, h: 844, label: '390x844' },
  { w: 320, h: 568, label: '320w' },
];

const legalOnlyDesktop = new Set(['/privacy/', '/terms/', '/cookies/']);

async function preparePage(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 25; i++) {
      window.scrollTo(0, i * window.innerHeight);
      await delay(60);
    }
    window.scrollTo(0, 0);
    await Promise.all(
      [...document.images].map((img) => {
        if (img.complete) return;
        return new Promise((r) => {
          img.onload = r;
          img.onerror = r;
        });
      }),
    );
  });
}

await mkdir(repoDir, { recursive: true });
await mkdir(path.dirname(zipOut), { recursive: true });
await mkdir(storeDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ reducedMotion: 'reduce' });
const page = await context.newPage();

for (const vp of viewports) {
  await page.setViewportSize({ width: vp.w, height: vp.h });
  for (const route of routes) {
    if (legalOnlyDesktop.has(route) && vp.label !== '1440x900') continue;

    const slug = route === '/' ? 'home' : route.replace(/\//g, '-').replace(/^-|-$/g, '');
    await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await preparePage(page);

    for (const mode of route === '/' || route === '/work/abel-fragrance/' ? ['light', 'dark'] : ['light']) {
      if (mode === 'dark') {
        await page.evaluate(() => document.documentElement.classList.add('dark'));
      }
      const suffix = mode === 'dark' ? '--dark' : '';
      await page.screenshot({
        path: path.join(repoDir, `${slug}--${vp.label}${suffix}--full.png`),
        fullPage: true,
      });
      await page.screenshot({
        path: path.join(repoDir, `${slug}--${vp.label}${suffix}--viewport.png`),
        fullPage: false,
      });
      if (mode === 'dark') {
        await page.evaluate(() => document.documentElement.classList.remove('dark'));
      }
    }
  }
}

await browser.close();

try {
  await cp(repoDir, storeDir, { recursive: true, force: true });
} catch (e) {
  console.warn('store copy', e.message);
}

try {
  await execFileAsync('zip', ['-r', zipOut, '.'], { cwd: repoDir });
  console.log('zip', zipOut);
} catch {
  console.warn('zip missing — install zip or archive qa/after-v5 manually');
}

console.log('done', repoDir);