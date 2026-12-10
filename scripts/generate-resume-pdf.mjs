import { chromium } from 'playwright';
import path from 'node:path';

const base = process.argv[2] || 'http://127.0.0.1:4330';
const out = path.resolve('public/resume.pdf');

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${base}/resume/print/`, { waitUntil: 'networkidle' });
await page.pdf({
  path: out,
  format: 'A4',
  printBackground: false,
  margin: { top: '10mm', bottom: '10mm', left: '12mm', right: '12mm' },
  preferCSSPageSize: true,
});
await browser.close();
console.log('Wrote', out);