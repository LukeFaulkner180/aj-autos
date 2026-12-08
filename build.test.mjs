import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { minifyCSS, rewriteHead } from './scripts/build-assets.mjs';

const sample = '.parent :focus { content: "a, b;}"; width: calc(100% - 2px); /* comment */ color: blue; }';
const compact = minifyCSS(sample);
assert.ok(compact.includes('.parent :focus'));
assert.ok(compact.includes('"a, b;}"'));
assert.ok(compact.includes('calc(100% - 2px)'));
assert.ok(!compact.includes('/* comment */'));
const original = '<head><meta name="robots" content="noindex"><link rel="stylesheet" href="styles.css"><script src="script.js" defer></script><script type="application/ld+json">{}</script></head>';
const paths = { css: 'assets/build/site.123.css', js: 'assets/build/site.123.js' };
const rewritten = rewriteHead(original, paths);
assert.equal(rewriteHead(rewritten, paths), rewritten);
assert.ok(rewritten.includes('name="robots"'));
assert.ok(rewritten.includes('application/ld+json'));
assert.ok(!rewritten.includes('src="script.js"'));
const manifest = JSON.parse(await readFile(new URL('./assets/build/manifest.json', import.meta.url), 'utf8'));
for (const [name, bundle] of Object.entries(manifest.bundles)) {
  await access(new URL(bundle.css, import.meta.url)); await access(new URL(bundle.js, import.meta.url));
  const checked = spawnSync(process.execPath, ['--check', bundle.js], { cwd: new URL('.', import.meta.url), encoding: 'utf8' });
  assert.equal(checked.status, 0, checked.stderr);
  assert.ok(bundle.cssGzipBytes < (name === 'site' ? 24000 : 32000));
  assert.ok(bundle.jsGzipBytes < 25000);
}
await assert.rejects(access(new URL('./reviews.html', import.meta.url)), { code: 'ENOENT' });
for (const filename of (await readdir(new URL('.', import.meta.url))).filter(name => name.endsWith('.html'))) {
  const html = await readFile(new URL(filename, import.meta.url), 'utf8');
  const head = html.match(/<head>([\s\S]*?)<\/head>/)[1];
  assert.equal((head.match(/<script\s+src=/g) || []).length, 1, filename + ' should load one shared JS bundle');
  assert.equal((head.match(/<link\s+rel="stylesheet"/g) || []).length, 1, filename + ' should load one stylesheet');
  assert.ok(!html.includes('src="assets/demo-cars.jpg"'));
  assert.ok(!html.includes('data-map-src') && !html.includes('data-load-map'));
  assert.ok(!html.includes('href="reviews.html"'), 'Review links belong to the home-page section');
  assert.ok(!html.includes('href="index.html#google-reviews"'), 'Reviews should be part of the home page without a menu or footer entry');
  assert.equal(html.includes('id="google-reviews"'), filename === 'index.html', 'The review section belongs only on the home page');
  assert.ok(!html.includes('data-review-motion'), 'No review playback controls');
  const expectedMap = ['index.html', 'contact.html', 'about.html'].includes(filename);
  assert.equal(html.includes('<template data-interactive-map>'), expectedMap);
  if (expectedMap) {
    const map = html.match(/<template data-interactive-map>(<iframe\b[^>]+><\/iframe>)<\/template>/)?.[1];
    assert.ok(map?.includes('src="https://maps.google.com/maps?'));
    assert.ok(!/\shidden(?:\s|>)/.test(map), 'Maps mount automatically when approached');
    assert.ok(html.includes(`<noscript>${map}</noscript>`));
  }
}
const reviewData = JSON.parse(await readFile(new URL('./reviews.json', import.meta.url), 'utf8'));
const home = await readFile(new URL('./index.html', import.meta.url), 'utf8');
assert.equal((home.match(/class="google-review-card"/g) || []).length, reviewData.reviews.length);
assert.ok(reviewData.reviews.length >= 5);
for (let index = 0; index < 6; index += 1) await access(new URL(`./assets/stock/demo-${index}.jpg`, import.meta.url));
console.log('PASS: deterministic bundles, asset budgets, stock images, automatic maps and home-page-only reviews.');
