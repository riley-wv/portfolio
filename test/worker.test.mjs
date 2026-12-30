// The Worker, over the built files in dist/. Run after a build (pnpm test does both).
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { DOMAIN } from '../src/domain.mjs';
import worker from '../worker/worker.mjs';

const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2' };
const ASSETS = {
  async fetch(request) {
    let path = new URL(request.url).pathname; if (path.endsWith('/')) path += 'index.html';
    const send = (p, status) => new Response(readFileSync(new URL('../dist' + p, import.meta.url)), { status, headers: { 'Content-Type': TYPES[p.split('.').pop()] ?? 'application/octet-stream' } });
    try { return send(path, 200) } catch { return send('/404.html', 404) }
  },
};
const get = path => worker.fetch(new Request(path.startsWith('http') ? path : `https://${DOMAIN}${path}`), { ASSETS });

test('www goes to the same page on the bare domain', async () => {
  const r = await get(`https://www.${DOMAIN}/work/tsr/?a=1`);
  assert.equal(r.status, 301);
  assert.equal(r.headers.get('Location'), `https://${DOMAIN}/work/tsr/?a=1`);
});

test('every kind of page is served whole, with a policy that allows its own scripts and no others', async () => {
  for (const [path, status] of [['/', 200], ['/work/tsr/', 200], ['/nothing/', 404]]) {
    const r = await get(path), html = await r.text(), csp = r.headers.get('Content-Security-Policy');
    assert.equal(r.status, status);
    assert.match(html, /<\/html>\s*$/);
    for (const [, attributes, body] of html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)) if (!attributes.includes('json')) assert.ok(csp.includes(createHash('sha256').update(body).digest('base64')), path);
    assert.doesNotMatch(csp.match(/script-src [^;]*/)[0], /unsafe/);
    assert.equal(r.headers.get('X-Content-Type-Options'), 'nosniff');
  }
});

test('versioned files are kept for good, and pages and missing files are not', async () => {
  const css = (await (await get('/')).text()).match(/\/assets\/site\.css\?v=\w+/)[0];
  assert.match((await get(css)).headers.get('Cache-Control'), /immutable/);
  assert.match((await get('/fonts/figtree.woff2')).headers.get('Cache-Control'), /max-age=2592000/);
  for (const path of ['/', '/assets/gone.js?v=1']) assert.equal((await get(path)).headers.get('Cache-Control'), null);
});
