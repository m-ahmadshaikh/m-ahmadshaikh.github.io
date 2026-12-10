/**
 * V5 storefront captures → public/assets/images/projects/{slug}/
 * Run: node scripts/harvest-v5-storefronts.mjs
 */
import { chromium, devices } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const repoRoot = path.resolve(import.meta.dirname, '..');
const publicRoot = path.join(repoRoot, 'public/assets/images/projects');

async function saveWebp(buffer, outDir, name) {
  await mkdir(outDir, { recursive: true });
  const webp = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 84 }).toBuffer();
  const avif = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).avif({ quality: 56 }).toBuffer();
  await writeFile(path.join(outDir, `${name}.webp`), webp);
  await writeFile(path.join(outDir, `${name}.avif`), avif);
  return webp.length;
}

async function dismissOverlays(page) {
  const selectors = [
    'button:has-text("Continue")',
    'button:has-text("Shop here")',
    'button:has-text("Stay")',
    'button:has-text("Accept")',
    '[aria-label="Close"]',
    '.popup-close',
    '#close',
  ];
  for (const sel of selectors) {
    const el = page.locator(sel).first();
    if (await el.isVisible({ timeout: 800 }).catch(() => false)) {
      await el.click().catch(() => {});
      await page.waitForTimeout(400);
    }
  }
}

async function shot(page, outDir, name) {
  const buffer = await page.screenshot({ type: 'png', fullPage: false });
  const nbytes = await saveWebp(buffer, outDir, name);
  console.log('  saved', name, nbytes);
}

const jobs = [
  {
    slug: 'abel-fragrance',
    shots: [
      { name: 'storefront-desktop', url: 'https://www.abel.nz/', viewport: { width: 1440, height: 900 } },
      { name: 'storefront-mobile', url: 'https://www.abel.nz/', device: 'iPhone 13' },
      { name: 'collection', url: 'https://www.abel.nz/collections/all', viewport: { width: 1440, height: 900 } },
      {
        name: 'pdp',
        url: 'https://www.abel.nz/collections/all/products/nurture-perfume-oil',
        viewport: { width: 1440, height: 900 },
      },
    ],
  },
  {
    slug: 'flooring-xtra',
    shots: [
      { name: 'storefront-desktop', url: 'https://www.flooringxtra.co.nz/', viewport: { width: 1440, height: 900 } },
      { name: 'storefront-mobile', url: 'https://www.flooringxtra.co.nz/', device: 'iPhone 13' },
      { name: 'collection', url: 'https://www.flooringxtra.co.nz/collections/carpet', viewport: { width: 1440, height: 900 } },
      {
        name: 'stores',
        url: 'https://www.flooringxtra.co.nz/pages/store-locator',
        viewport: { width: 1440, height: 900 },
      },
    ],
  },
  {
    slug: 'baya',
    shots: [
      { name: 'storefront-desktop', url: 'https://www.baya.co.nz/', viewport: { width: 1440, height: 900 }, dismiss: true },
      { name: 'storefront-mobile', url: 'https://www.baya.co.nz/', device: 'iPhone 13', dismiss: true },
    ],
  },
  {
    slug: 'furtex',
    shots: [
      { name: 'storefront-desktop', url: 'https://www.furtex.com.au/', viewport: { width: 1440, height: 900 } },
      { name: 'storefront-mobile', url: 'https://www.furtex.com.au/', device: 'iPhone 13' },
    ],
  },
  {
    slug: 'pointer-hound',
    shots: [
      {
        name: 'pdp',
        url: 'https://www.pointerandhound.com/products/classic-dog-collar',
        viewport: { width: 1440, height: 900 },
      },
      { name: 'storefront-desktop', url: 'https://www.pointerandhound.com/', viewport: { width: 1440, height: 900 } },
    ],
  },
  {
    slug: 'windsor-hardware',
    shots: [{ name: 'storefront-desktop', url: 'https://www.windsorhardware.co.nz/', viewport: { width: 1440, height: 900 } }],
  },
];

const browser = await chromium.launch();
for (const job of jobs) {
  const outDir = path.join(publicRoot, job.slug);
  console.log('job', job.slug);
  for (const s of job.shots) {
    let context;
    if (s.device) {
      context = await browser.newContext({ ...devices[s.device] });
    } else {
      context = await browser.newContext({ viewport: s.viewport });
    }
    const page = await context.newPage();
    try {
      await page.goto(s.url, { waitUntil: 'networkidle', timeout: 90000 });
      await page.waitForTimeout(1500);
      if (s.dismiss) await dismissOverlays(page);
      await shot(page, outDir, s.name);
      if (s.name.includes('storefront')) {
        await saveWebp(await page.screenshot({ type: 'png' }), outDir, 'hero');
      }
    } catch (e) {
      console.error('  fail', s.name, e.message);
    }
    await context.close();
  }
}
await browser.close();
console.log('harvest v5 complete');