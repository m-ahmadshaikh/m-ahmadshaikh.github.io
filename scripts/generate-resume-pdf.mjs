import { chromium } from 'playwright';
import path from 'node:path';

const base = process.argv[2] || 'http://127.0.0.1:4321';
const out = path.resolve('public/resume.pdf');

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${base}/resume/`, { waitUntil: 'networkidle' });
await page.pdf({
  path: out,
  format: 'A4',
  printBackground: true,
  margin: { top: '12mm', bottom: '12mm', left: '14mm', right: '14mm' },
});
await browser.close();
console.log('Wrote', out);