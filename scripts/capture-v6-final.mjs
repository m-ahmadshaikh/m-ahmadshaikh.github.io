/**
 * V6 release archive — full-page captures for coordinator scoring.
 * PREVIEW_URL=http://127.0.0.1:4330 node scripts/capture-v6-final.mjs
 */
import { chromium } from 'playwright';
import { mkdir, cp, rm } from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4330';
const repoDir = path.resolve('qa/v6-final');
const storeDir = '/cursor/stores/self/media/v6-final';
const zipOut = path.resolve('qa/downloads/v6-final.zip');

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
  { w: 1440, h: 900, label: '1440' },
  { w: 1280, h: 800, label: '1280' },
  { w: 768, h: 1024, label: '768' },
  { w: 390, h: 844, label: '390' },
  { w: 320, h: 568, label: '320' },
];

const legalOnlyDesktop = new Set(['/privacy/', '/terms/', '/cookies/']);

async function waitForImages(page) {
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((img) => {
        if (img.complete) return img.decode?.().catch(() => undefined);
        return new Promise((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      }),
    );
  });
}

async function preparePage(page) {
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    const maxY = Math.max(0, document.body.scrollHeight - window.innerHeight);
    for (let y = 0; y <= maxY; y += window.innerHeight) {
      window.scrollTo(0, y);
      await delay(50);
    }
    window.scrollTo(0, 0);
  });
  await waitForImages(page);
}

/** Sticky/fixed chrome paints multiple times in Chromium full-page shots — flatten for capture only. */
async function stabilizeForFullPageScreenshot(page) {
  await page.evaluate(() => {
    if (document.getElementById('qa-fullpage-capture')) return;
    const style = document.createElement('style');
    style.id = 'qa-fullpage-capture';
    style.textContent = `
      .site-header { position: static !important; top: auto !important; }
      .skip-link { display: none !important; }
    `;
    document.head.appendChild(style);
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    window.scrollTo(0, 0);
  });
}

await rm(repoDir, { recursive: true, force: true });
await rm(storeDir, { recursive: true, force: true });
await mkdir(repoDir, { recursive: true });
await mkdir(storeDir, { recursive: true });
await mkdir(path.dirname(zipOut), { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ reducedMotion: 'reduce' });
const page = await context.newPage();

for (const vp of viewports) {
  await page.setViewportSize({ width: vp.w, height: vp.h });
  for (const route of routes) {
    if (legalOnlyDesktop.has(route) && vp.label !== '1440') continue;

    const slug = route === '/' ? 'home' : route.replace(/\//g, '-').replace(/^-|-$/g, '');
    await page.goto(base + route, { waitUntil: 'networkidle', timeout: 90000 });
    await preparePage(page);
    await stabilizeForFullPageScreenshot(page);

    const modes =
      route === '/' || route === '/work/abel-fragrance/' ? ['light', 'dark'] : ['light'];

    for (const mode of modes) {
      if (mode === 'dark') {
        await page.evaluate(() => document.documentElement.classList.add('dark'));
        await page.waitForTimeout(150);
      }
      const suffix = mode === 'dark' ? '--dark' : '';
      const file = `${slug}--${vp.label}${suffix}--full.png`;
      const repoPath = path.join(repoDir, file);
      const storePath = path.join(storeDir, file);
      await page.screenshot({ path: repoPath, fullPage: true });
      await cp(repoPath, storePath);
      if (mode === 'dark') {
        await page.evaluate(() => document.documentElement.classList.remove('dark'));
      }
    }
  }
}

await browser.close();
await execFileAsync('zip', ['-r', zipOut, '.'], { cwd: repoDir });
console.log('v6-final archive', routes.length, 'routes ×', viewports.length, 'widths →', zipOut);