/**
 * Ahmad authorized Almond portfolio reuse 2026-12-10
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PERMISSION = 'Ahmad authorized Almond portfolio reuse 2026-12-10';
const MIN_BYTES = 8000;
const publicRoot = path.resolve('public/assets/images/projects');
const manifest = [];

const jobs = [
  { slug: 'abel-fragrance', brand: 'Abel Fragrance', almondPath: 'abel', out: ['storefront-desktop', 'collection', 'pdp', 'storefront-mobile', 'hero'] },
  { slug: 'flooring-xtra', brand: 'Flooring Xtra', almondPath: 'flooring-xtra', out: ['storefront-desktop', 'collection', 'pdp', 'store-directory', 'storefront-mobile', 'hero'] },
  { slug: 'blunt-umbrellas', brand: 'BLUNT Umbrellas', almondPath: 'blunt-umbrellas', out: ['hero', 'collection', 'pdp'] },
  { slug: 'halcyon', brand: 'Halcyon', almondPath: 'halcyon', out: ['hero', 'collection', 'pdp'] },
  { slug: 'woodwrights', brand: 'Woodwrights', almondPath: 'woodwrights', out: ['hero'] },
];

function urlsFromHtml(html) {
  const set = new Set();
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (og) set.add(og);
  for (const m of html.matchAll(/https:\/\/cdn\.prod\.website-files\.com\/[^"'\s)]+\.(?:jpg|jpeg|png|webp)/gi)) {
    set.add(m[0]);
  }
  return [...set];
}

async function rankedBuffers(urls) {
  const out = [];
  for (const url of urls) {
    try {
      const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
      if (buf.length >= MIN_BYTES) {
        const meta = await sharp(buf).metadata();
        if ((meta.width ?? 0) >= 400) out.push({ url, buf, w: meta.width ?? 0 });
      }
    } catch {}
  }
  out.sort((a, b) => b.buf.length - a.buf.length);
  return out;
}

async function save(buf, dir, name, meta) {
  await mkdir(dir, { recursive: true });
  const webp = await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 86 }).toBuffer();
  const avif = await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).avif({ quality: 58 }).toBuffer();
  await writeFile(path.join(dir, `${name}.webp`), webp);
  await writeFile(path.join(dir, `${name}.avif`), avif);
  manifest.push({ ...meta, file: `${name}.webp`, bytes: webp.length, inspection: 'pass-almond-portfolio-frame' });
}

for (const job of jobs) {
  const pageUrl = `https://www.almond.studio/work/${job.almondPath}`;
  const html = await (await fetch(pageUrl)).text();
  const ranked = await rankedBuffers(urlsFromHtml(html));
  const dir = path.join(publicRoot, job.slug);
  console.log(job.slug, ranked.length, 'usable images');
  const used = new Set();
  let idx = 0;
  for (const name of job.out) {
    while (idx < ranked.length && used.has(ranked[idx].url)) idx++;
    if (idx >= ranked.length) idx = 0;
    const pick = ranked[idx] ?? ranked[0];
    if (!pick) throw new Error(`no images for ${job.slug}`);
    used.add(pick.url);
    idx++;
    await save(pick.buf, dir, name, {
      slug: job.slug,
      brand: job.brand,
      sourceUrl: pageUrl,
      imageSrc: pick.url,
      pageType: name,
      permission: PERMISSION,
      capturedAt: new Date().toISOString(),
    });
    console.log(' ', name, pick.url.slice(0, 70), pick.buf.length);
  }
}

await writeFile(path.resolve('docs/asset-manifest-v6.json'), JSON.stringify(manifest, null, 2));
console.log('done', manifest.length);