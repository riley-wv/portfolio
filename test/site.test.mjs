// Checks the finished files in dist/. Run with: pnpm test
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { P } from '../src/data.mjs';

const at = p => new URL('../dist/' + p, import.meta.url), read = p => readFileSync(at(p), 'utf8');
const pages = ['index.html', '404.html', ...P.map(p => `work/${p.id}/index.html`)];
const home = read('index.html');

test('every project has a picture in the house, a pop-up and its own page', () => {
  for (const { id, name } of P) {
    assert.ok(home.includes(`class="go open" href="/work/${id}/"`), `${id} is missing from its room`);
    assert.ok(home.includes(`id="p-${id}"`), `${id} has no pop-up`);
    assert.ok(home.includes(`<symbol id="pic-${id}"`), `${id} has no picture`);
    assert.match(read(`work/${id}/index.html`), new RegExp(`<h1[^>]*>${name.replace(/[.]/g, '\\.')}</h1>`));
  }
  assert.equal(readdirSync(at('work')).length, P.length);
});
test('links, pictures, fonts and scripts all point at something that exists', () => {
  for (const page of pages) for (const [, url] of read(page).matchAll(/(?:href|src|content)="(\/[^"]*)"/g)) {
    const [path, hash] = url.replace(/\?.*$/, '').split('#');
    const file = path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(at(file)), `${page} links to ${url}`);
    if (hash) assert.ok(read(file).includes(`id="${hash}"`), `${page} links to ${url}, which has no such place`);
  }
  for (const [, url] of read('assets/site.css').matchAll(/url\((\/[^)]+)\)/g)) assert.ok(existsSync(at(url.slice(1))), url);
});
test('every page has one h1, a title, a description, a language and no repeated ids', () => {
  const titles = new Set();
  for (const page of pages) {
    const html = read(page), ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(html.match(/<h1/g)?.length, 1, page);
    assert.match(html, /<html lang="en-AU">/);
    assert.match(html, /<meta name="description" content="[^"]{10,}">/, page);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], page);
    titles.add(html.match(/<title>(.+)<\/title>/)[1]);
  }
  assert.equal(titles.size, pages.length);
});
test('nothing loads from another site', () => {
  for (const page of pages) assert.doesNotMatch(read(page), /<(?:script|img|image|link(?! rel="canonical"))[^>]+(?:src|href)="https?:/, page);
});
test('no unfinished text', () => {
  for (const page of pages) assert.doesNotMatch(read(page), /undefined|\[object|NaN|TODO|lorem/i, page);
});
