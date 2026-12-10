#!/usr/bin/env node
/**
 * Check internal links and common assets on a locally served portfolio.
 * Usage: node scripts/check-links.mjs [baseUrl]
 */
const base = (process.argv[2] || 'http://localhost:8080').replace(/\/$/, '');

const res = await fetch(base);
if (!res.ok) {
  console.error(`Failed to load ${base}: ${res.status}`);
  process.exit(1);
}

const html = await res.text();
const hrefRe = /href=["']([^"'#?][^"']*)["']/gi;
const hrefs = [...html.matchAll(hrefRe)].map((m) => m[1]);

const internal = hrefs.filter(
  (h) => !h.startsWith('mailto:') && !h.startsWith('tel:') && !h.startsWith('http')
);

let failed = 0;
for (const href of internal) {
  const url = `${base}/${href.replace(/^\//, '')}`;
  try {
    const r = await fetch(url, { method: 'HEAD' });
    const ok = r.ok || r.status === 405;
    if (!ok) {
      const r2 = await fetch(url);
      if (!r2.ok) {
        console.error('FAIL', href, r2.status);
        failed++;
        continue;
      }
    }
    console.log('OK  ', href);
  } catch (e) {
    console.error('FAIL', href, e.message);
    failed++;
  }
}

for (const href of hrefs.filter((h) => h.startsWith('http'))) {
  try {
    const r = await fetch(href, { method: 'HEAD', redirect: 'follow' });
    if (r.ok || r.status === 405 || r.status === 999) {
      console.log('OK  ', href);
    } else {
      console.warn('WARN', href, r.status);
    }
  } catch {
    console.warn('WARN', href, '(network)');
  }
}

process.exit(failed ? 1 : 0);