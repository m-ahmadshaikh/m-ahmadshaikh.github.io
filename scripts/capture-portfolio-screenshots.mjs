import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const base = (process.argv[2] || 'http://127.0.0.1:4321/').replace(/\/?$/, '/');
const outDir = process.argv[3] || '/cursor/stores/self/media';

const shots = [
  { path: '', name: 'portfolio-home', fullPage: true },
  { path: 'work/b2b-pricing/', name: 'portfolio-b2b-case', fullPage: true },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

for (const viewport of [
  { w: 1440, h: 900, suffix: 'desktop' },
  { w: 390, h: 844, suffix: 'mobile' },
]) {
  const page = await browser.newPage({ viewport: { width: viewport.w, height: viewport.h } });
  for (const shot of shots) {
    const url = new URL(shot.path, base).toString();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(500);
    const file = path.join(outDir, `${shot.name}-${viewport.suffix}.png`);
    await page.screenshot({ path: file, fullPage: shot.fullPage });
    console.log('Saved', file);
  }
  await page.close();
}

await browser.close();