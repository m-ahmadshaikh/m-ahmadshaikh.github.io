import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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
];

for (const route of routes) {
  test(`a11y ${route}`, async ({ page }, testInfo) => {
    await page.goto(route, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page }).analyze();
    await testInfo.attach('axe-violations', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });

  test(`a11y dark ${route}`, async ({ page }, testInfo) => {
    await page.goto(route, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.documentElement.classList.add('dark'));
    const results = await new AxeBuilder({ page }).analyze();
    await testInfo.attach('axe-violations-dark', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}