/**
 * Harvest public reference imagery for V4 manifest.
 * Pending captures → private-assets/review-captures/
 * Authorised (Almond published thumbs) → public/assets/images/projects/
 */
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const repoRoot = path.resolve(import.meta.dirname, '..');
const publicRoot = path.join(repoRoot, 'public/assets/images/projects');
const privateRoot = path.join(repoRoot, 'private-assets/review-captures');

const almondCases = [
  { slug: 'abel-fragrance', url: 'https://www.almond.studio/work/abel', authorised: true },
  { slug: 'blunt-umbrellas', url: 'https://www.almond.studio/work/blunt', authorised: true },
  { slug: 'flooring-xtra', url: 'https://www.almond.studio/work/flooring-xtra', authorised: true },
  { slug: 'woodwrights', url: 'https://www.almond.studio/work/woodwrights', authorised: true },
  { slug: 'halcyon', url: 'https://www.almond.studio/work/halcyon', authorised: true },
];

const storefronts = [
  { slug: 'baya', url: 'https://www.baya.co.nz/', caseHref: '/work/baya-furtex-b2b/' },
  { slug: 'furtex', url: 'https://www.furtex.com.au/', caseHref: '/work/baya-furtex-b2b/' },
  { slug: 'pointer-hound', url: 'https://www.pointerandhound.com/', caseHref: '/work/pointer-hound/' },
  { slug: 'windsor-hardware', url: 'https://www.windsorah.com.au/', caseHref: '/work/windsor-hardware/' },
];

const manifest = [];

async function saveWebp(buffer, outDir, name) {
  await mkdir(outDir, { recursive: true });
  const webp = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  const avif = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).avif({ quality: 55 }).toBuffer();
  const webpPath = path.join(outDir, `${name}.webp`);
  const avifPath = path.join(outDir, `${name}.avif`);
  await writeFile(webpPath, webp);
  await writeFile(avifPath, avif);
  return { webp: webpPath, avif: avifPath };
}

async function captureHero(page, url, selector = 'body') {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2000);
  const el = (await page.$(selector)) || page;
  const shot = await page.screenshot({ type: 'png', fullPage: false });
  return shot;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const item of almondCases) {
  try {
    await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(2500);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content').catch(() => null);
    let buffer;
    if (og) {
      const res = await fetch(og);
      buffer = Buffer.from(await res.arrayBuffer());
      manifest.push({
        slug: item.slug,
        sourceUrl: og,
        almondPage: item.url,
        status: item.authorised ? 'authorised' : 'pending',
        usage: 'home, work index, case hero',
        note: 'Studio Almond public case study OG image',
      });
    } else {
      buffer = await page.screenshot({ type: 'png' });
      manifest.push({
        slug: item.slug,
        sourceUrl: item.url,
        status: 'pending',
        usage: 'review only',
        note: 'Viewport capture — OG not found',
      });
    }
    const dir = item.authorised ? path.join(publicRoot, item.slug) : path.join(privateRoot, item.slug);
    const saved = await saveWebp(buffer, dir, 'hero');
    console.log('almond', item.slug, saved.webp);
  } catch (e) {
    manifest.push({ slug: item.slug, almondPage: item.url, status: 'reject', error: String(e) });
    console.error('fail almond', item.slug, e.message);
  }
}

for (const store of storefronts) {
  try {
    const buffer = await captureHero(page, store.url);
    const dir = path.join(privateRoot, store.slug);
    await saveWebp(buffer, dir, 'storefront-review');
    manifest.push({
      slug: store.slug,
      sourceUrl: store.url,
      status: 'pending',
      usage: 'private review only — not in public build',
      caseHref: store.caseHref,
      note: 'Public storefront marketing capture for Ahmad approval',
    });
    console.log('storefront pending', store.slug);
  } catch (e) {
    manifest.push({ slug: store.slug, sourceUrl: store.url, status: 'reject', error: String(e) });
  }
}

await browser.close();

const manifestMd = `# Asset approval manifest (generated)

| Slug | Source | Status | Public path | Usage |
|------|--------|--------|-------------|-------|
${manifest
  .map((m) => `| ${m.slug} | ${m.sourceUrl || m.almondPage || '—'} | **${m.status}** | ${m.status === 'authorised' ? `public/assets/images/projects/${m.slug}/` : m.status === 'pending' ? 'private-assets/review-captures/' : '—'} | ${m.usage || m.note || ''} |`)
  .join('\n')}
`;

await mkdir(path.join(repoRoot, 'docs'), { recursive: true });
await writeFile(path.join(repoRoot, 'docs/ASSET-APPROVAL-MANIFEST.md'), manifestMd);
await writeFile(path.join(repoRoot, 'docs/asset-manifest.json'), JSON.stringify(manifest, null, 2));
console.log('manifest written', manifest.length, 'entries');