/**
 * V6 release checks → JSON on stdout for qa/FINDINGS.md
 * PREVIEW_URL=http://127.0.0.1:4330 node scripts/qa-v6-release.mjs
 */
import { chromium } from 'playwright';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4330';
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
];

const report = {
  previewUrl: base,
  at: new Date().toISOString(),
  horizontalOverflow: [],
  consoleErrors: [],
  failedRequests: [],
  brokenImages: [],
  seo: [],
  resumePdf: null,
  navKeyboard: null,
  mobileMenu: null,
};

const browser = await chromium.launch();
const context = await browser.newContext({ reducedMotion: 'reduce' });
const page = await context.newPage();

page.on('console', (msg) => {
  if (msg.type() === 'error') report.consoleErrors.push(msg.text());
});
page.on('requestfailed', (req) => {
  report.failedRequests.push({ url: req.url(), error: req.failure()?.errorText });
});

for (const route of routes) {
  await page.goto(base + route, { waitUntil: 'networkidle', timeout: 90000 });
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth > doc.clientWidth + 1;
  });
  if (overflow) report.horizontalOverflow.push(route);

  const broken = await page.evaluate(() =>
    [...document.images]
      .filter((img) => img.naturalWidth === 0 && img.getAttribute('src'))
      .map((img) => img.getAttribute('src')),
  );
  if (broken.length) report.brokenImages.push({ route, srcs: broken });

  const meta = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
    ogTitle: document.querySelector('meta[property="og:title"]')?.getAttribute('content') ?? '',
  }));
  report.seo.push({ route, ...meta });
}

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + '/', { waitUntil: 'networkidle' });
report.mobileMenu = await page.evaluate(() => {
  const dialog = document.getElementById('mobile-nav');
  const openBtn = document.querySelector('[commandfor="mobile-nav"][command="show-modal"]');
  return {
    hasDialog: Boolean(dialog),
    hasOpenControl: Boolean(openBtn),
  };
});

await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(base + '/', { waitUntil: 'networkidle' });
await page.keyboard.press('Tab');
report.navKeyboard = await page.evaluate(() => {
  const active = document.activeElement;
  return {
    firstTabFocus: active?.className?.includes('skip-link') || active?.tagName === 'A',
    focusedTag: active?.tagName,
    focusedClass: active?.className,
  };
});

try {
  const pdfPath = path.resolve('public/resume.pdf');
  const st = await stat(pdfPath);
  const head = await page.goto(base + '/resume.pdf', { waitUntil: 'networkidle' });
  report.resumePdf = {
    bytes: st.size,
    httpStatus: head?.status(),
    contentType: head?.headers()['content-type'],
  };
} catch (e) {
  report.resumePdf = { error: String(e) };
}

await browser.close();

const uniqueConsole = [...new Set(report.consoleErrors)];
const uniqueFailed = report.failedRequests.filter(
  (f, i, arr) => arr.findIndex((x) => x.url === f.url) === i,
);
console.log(
  JSON.stringify(
    {
      ...report,
      consoleErrors: uniqueConsole,
      failedRequests: uniqueFailed,
      summary: {
        overflowRoutes: report.horizontalOverflow.length,
        consoleErrorCount: uniqueConsole.length,
        failedRequestCount: uniqueFailed.length,
        brokenImageRoutes: report.brokenImages.length,
      },
    },
    null,
    2,
  ),
);