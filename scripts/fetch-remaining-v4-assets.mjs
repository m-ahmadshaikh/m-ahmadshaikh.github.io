import { chromium } from 'playwright';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const repoRoot = path.resolve(import.meta.dirname, '..');
const publicRoot = path.join(repoRoot, 'public/assets/images/projects');
const privateRoot = path.join(repoRoot, 'private-assets/review-captures');

const almondSlugs = [
  ['blunt-umbrellas', 'blunt'],
  ['pointer-hound', 'pointer-and-hound'],
  ['windsor-hardware', 'windsor-architectural-hardware'],
  ['baya', 'baya'],
  ['furtex', 'furtex'],
];

const storefronts = [
  ['baya', 'https://furtex.com.au/collections/baya'],
  ['furtex', 'https://furtex.com.au'],
  ['pointer-hound', 'https://pointerandhound.co.nz'],
  ['windsor-hardware', 'https://www.windsorarchitectural.com.au'],
];

async function saveWebp(buffer, outDir, name) {
  await mkdir(outDir, { recursive: true });
  const webp = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  await writeFile(path.join(outDir, `${name}.webp`), webp);
  const avif = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).avif({ quality: 55 }).toBuffer();
  await writeFile(path.join(outDir, `${name}.avif`), avif);
}

function ogFromHtml(html) {
  const m = html.match(/property="og:image" content="([^"]+)"/);
  return m?.[1] ?? null;
}

const manifest = JSON.parse(await readFile(path.join(repoRoot, 'docs/asset-manifest.json'), 'utf8'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const [slug, almondSlug] of almondSlugs) {
  const url = `https://www.almond.studio/work/${almondSlug}`;
  try {
    const html = await (await fetch(url)).text();
    const og = ogFromHtml(html);
    if (og) {
      const buf = Buffer.from(await (await fetch(og)).arrayBuffer());
      const dir = path.join(publicRoot, slug === 'baya' || slug === 'furtex' ? slug : slug);
      await saveWebp(buf, dir, 'hero');
      manifest.push({
        slug,
        sourceUrl: og,
        almondPage: url,
        status: 'authorised',
        usage: 'home, work, case',
        note: 'Studio Almond public OG',
      });
      console.log('almond og', slug);
      continue;
    }
  } catch {}
}

for (const [slug, url] of storefronts) {
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
    await page.waitForTimeout(2000);
    const buf = await page.screenshot({ type: 'png' });
    const dir = path.join(privateRoot, slug);
    await saveWebp(buf, dir, 'storefront-review');
    manifest.push({
      slug,
      sourceUrl: url,
      status: 'pending',
      usage: 'private review — not in public build until Ahmad approves',
    });
    console.log('pending storefront', slug);
  } catch (e) {
    manifest.push({ slug, sourceUrl: url, status: 'reject', error: String(e) });
    console.error('fail', slug, e.message);
  }
}

await browser.close();
await writeFile(path.join(repoRoot, 'docs/asset-manifest.json'), JSON.stringify(manifest, null, 2));
console.log('done');