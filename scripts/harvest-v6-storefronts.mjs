/**
 * V6 storefront recapture with popup dismissal, 404 guard, manifest log.
 * node scripts/harvest-v6-storefronts.mjs
 */
import { chromium, devices } from 'playwright';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const repoRoot = path.resolve(import.meta.dirname, '..');
const publicRoot = path.join(repoRoot, 'public/assets/images/projects');
const manifestPath = path.join(repoRoot, 'docs/asset-capture-log-v6.json');

const NOT_FOUND_RE = /page not found|404|sorry,\s*page|couldn't find/i;

async function saveWebp(buffer, outDir, name) {
  await mkdir(outDir, { recursive: true });
  const webp = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 86 }).toBuffer();
  const avif = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).avif({ quality: 58 }).toBuffer();
  await writeFile(path.join(outDir, `${name}.webp`), webp);
  await writeFile(path.join(outDir, `${name}.avif`), avif);
  return webp.length;
}

async function dismissUi(page) {
  const attempts = [
    '#onetrust-accept-btn-handler',
    'button#shopify-pc__prefs__accept-all',
    'button:has-text("Accept")',
    'button:has-text("Accept all")',
    'button:has-text("Allow all")',
    'button:has-text("Agree")',
    'button:has-text("I agree")',
    'button:has-text("Got it")',
    'button:has-text("Continue shopping")',
    'button:has-text("Shop now")',
    'button:has-text("Stay on")',
    'button:has-text("New Zealand")',
    'button:has-text("Australia")',
    'button:has-text("Close")',
    '[aria-label="Close"]',
    '[aria-label="Close dialog"]',
    'button.newsletter-popup__close',
    '.needsclick button:has-text("No thanks")',
    'button:has-text("No, thanks")',
  ];
  for (let round = 0; round < 3; round++) {
    for (const sel of attempts) {
      const loc = page.locator(sel).first();
      if (await loc.isVisible({ timeout: 400 }).catch(() => false)) {
        await loc.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(350);
      }
    }
  }
}

async function assertHealthyPage(page) {
  const text = await page.locator('body').innerText();
  const title = await page.title();
  if (NOT_FOUND_RE.test(text) || NOT_FOUND_RE.test(title)) {
    throw new Error(`soft 404 detected: ${title}`);
  }
}

async function waitForVisualReady(page) {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(800);
  await dismissUi(page);
  await page.waitForTimeout(600);
  await dismissUi(page);
  await page.evaluate(async () => {
    await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);
    const imgs = [...document.images].slice(0, 24);
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return;
        return new Promise((r) => {
          img.addEventListener('load', r, { once: true });
          img.addEventListener('error', r, { once: true });
        });
      }),
    );
  });
  await page.waitForTimeout(500);
}

const captures = [
  {
    slug: 'abel-fragrance',
    brand: 'Abel Fragrance',
    shots: [
      { name: 'storefront-desktop', url: 'https://www.abelfragrance.com/', vp: { width: 1440, height: 900 } },
      { name: 'collection', url: 'https://www.abelfragrance.com/collections/shop-all', vp: { width: 1440, height: 900 } },
      {
        name: 'pdp',
        url: 'https://www.abelfragrance.com/products/eden-50ml-eau-de-parfum',
        vp: { width: 1440, height: 900 },
      },
      { name: 'storefront-mobile', url: 'https://www.abelfragrance.com/', device: 'iPhone 13' },
    ],
  },
  {
    slug: 'flooring-xtra',
    brand: 'Flooring Xtra',
    shots: [
      { name: 'storefront-desktop', url: 'https://www.flooringxtra.co.nz/', vp: { width: 1440, height: 900 } },
      { name: 'collection', url: 'https://www.flooringxtra.co.nz/collections/carpet', vp: { width: 1440, height: 900 } },
      {
        name: 'pdp',
        url: 'https://www.flooringxtra.co.nz/products/regent-50oz-san-diego',
        vp: { width: 1440, height: 900 },
      },
      {
        name: 'store-directory',
        url: 'https://www.flooringxtra.co.nz/pages/stores',
        vp: { width: 1440, height: 900 },
      },
      { name: 'storefront-mobile', url: 'https://www.flooringxtra.co.nz/', device: 'iPhone 13' },
    ],
  },
  {
    slug: 'pointer-hound',
    brand: 'Pointer & Hound',
    shots: [
      {
        name: 'pdp',
        url: 'https://www.pointerandhound.com/products/the-hound-collar-leather-black',
        vp: { width: 1440, height: 900 },
      },
      {
        name: 'collection',
        url: 'https://www.pointerandhound.com/collections/collars',
        vp: { width: 1440, height: 900 },
      },
    ],
  },
  {
    slug: 'baya',
    brand: 'Baya',
    shots: [{ name: 'storefront-desktop', url: 'https://www.baya.co.nz/', vp: { width: 1440, height: 900 } }],
  },
  {
    slug: 'furtex',
    brand: 'Furtex',
    shots: [
      { name: 'storefront-desktop', url: 'https://www.furtex.com.au/', vp: { width: 1440, height: 900 } },
      { name: 'collection', url: 'https://www.furtex.com.au/collections/all', vp: { width: 1440, height: 900 } },
    ],
  },
  {
    slug: 'blunt-umbrellas',
    brand: 'BLUNT Umbrellas',
    shots: [
      {
        name: 'collection',
        url: 'https://www.bluntumbrellas.com/collections/umbrellas',
        vp: { width: 1440, height: 900 },
      },
      {
        name: 'pdp',
        url: 'https://www.bluntumbrellas.com/products/blunt-umbrella-metropolitan',
        vp: { width: 1440, height: 900 },
      },
    ],
  },
  {
    slug: 'halcyon',
    brand: 'Halcyon',
    shots: [
      { name: 'collection', url: 'https://www.halcyonlinen.com/collections/bed-linen', vp: { width: 1440, height: 900 } },
      { name: 'pdp', url: 'https://www.halcyonlinen.com/products/flax-linen-sheet-set', vp: { width: 1440, height: 900 } },
    ],
  },
  {
    slug: 'windsor-hardware',
    brand: 'Windsor Hardware',
    shots: [
      { name: 'collection', url: 'https://www.windsorhardware.co.nz/collections/door-handles', vp: { width: 1440, height: 900 } },
    ],
  },
];

const log = [];
const browser = await chromium.launch();

for (const job of captures) {
  const outDir = path.join(publicRoot, job.slug);
  console.log('\n==', job.slug);
  for (const shot of job.shots) {
    const ctx = shot.device
      ? await browser.newContext({ ...devices[shot.device] })
      : await browser.newContext({ viewport: shot.vp });
    const page = await ctx.newPage();
    const entry = {
      slug: job.slug,
      brand: job.brand,
      file: `${shot.name}.webp`,
      sourceUrl: shot.url,
      pageType: shot.name,
      capturedAt: new Date().toISOString(),
      permission: 'preview-reference',
      inspection: 'fail',
      bytes: 0,
      error: null,
    };
    try {
      await page.goto(shot.url, { waitUntil: 'commit', timeout: 45000 });
      await page.waitForLoadState('domcontentloaded', { timeout: 20000 }).catch(() => {});
      await waitForVisualReady(page);
      await assertHealthyPage(page);
      const bytes = await saveWebp(await page.screenshot({ type: 'png', fullPage: false }), outDir, shot.name);
      entry.bytes = bytes;
      entry.inspection = bytes > 12_000 ? 'pass-visual-review-required' : 'fail-too-small';
      if (shot.name === 'storefront-desktop' || shot.name === 'collection' || shot.name === 'pdp') {
        await saveWebp(await page.screenshot({ type: 'png' }), outDir, 'hero').catch(() => {});
      }
      if (job.slug === 'blunt-umbrellas' && shot.name === 'collection') {
        await saveWebp(await page.screenshot({ type: 'png' }), outDir, 'hero');
      }
      if (job.slug === 'halcyon' && shot.name === 'pdp') {
        await saveWebp(await page.screenshot({ type: 'png' }), outDir, 'hero');
      }
      console.log('  ok', shot.name, bytes);
    } catch (e) {
      entry.error = String(e.message || e);
      console.error('  FAIL', shot.name, entry.error);
    }
    log.push(entry);
    await ctx.close();
  }
}

await browser.close();
await writeFile(manifestPath, JSON.stringify(log, null, 2));
console.log('\nWrote', manifestPath);