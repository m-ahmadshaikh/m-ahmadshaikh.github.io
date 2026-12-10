import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/work/',
  '/resume/',
  '/work/abel-fragrance/',
  '/work/flooring-xtra/',
  '/work/acorn-furniture/',
  '/work/pointer-hound/',
  '/work/woodwrights/',
  '/work/windsor-hardware/',
  '/work/halcyon/',
  '/work/heirest/',
  '/work/blunt-umbrellas/',
  '/work/baya-furtex-b2b/',
  '/privacy/',
  '/terms/',
  '/cookies/',
];

async function scrollAndDecode(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    for (let i = 0; i < 20; i++) {
      window.scrollTo(0, i * window.innerHeight);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      [...document.images].map((img) => {
        if (img.complete && img.naturalWidth > 0) return;
        return new Promise((r) => {
          img.addEventListener('load', r, { once: true });
          img.addEventListener('error', r, { once: true });
        });
      }),
    );
  });
}

for (const route of routes) {
  test(`images ${route}`, async ({ page }) => {
    const failed: string[] = [];
    page.on('response', (res) => {
      if (res.request().resourceType() === 'image' && res.status() >= 400) {
        failed.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto(route, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await scrollAndDecode(page);

    const broken = await page.evaluate(() =>
      [...document.images]
        .filter((img) => {
          const rect = img.getBoundingClientRect();
          const visible = rect.width > 0 && rect.height > 0;
          const required = img.closest('.editorial-image, .project-cover, .case-gallery, .next-card');
          if (!required) return false;
          return visible && (!img.complete || img.naturalWidth === 0);
        })
        .map((img) => img.currentSrc || img.src),
    );

    expect(failed, `failed image requests on ${route}`).toEqual([]);
    expect(broken, `broken visible portfolio images on ${route}`).toEqual([]);
  });
}