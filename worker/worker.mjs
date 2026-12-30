// Serves the files in dist/. It runs in front of them for what they can't do alone: send www to
// the bare domain, put security headers on every response, and cache versioned files for good.
import { DOMAIN } from '../src/domain.mjs';

const HEADERS = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// Everything a page loads is its own. The inline scripts in a page are allowed by their hash,
// worked out from the page being served, so the two can't drift apart. JSON blocks never run.
const INLINE = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g;
async function policy(html) {
  const hashes = new Set();
  for (const [, attributes, body] of html.matchAll(INLINE)) {
    if (!body || /type="application\/(ld\+)?json"/.test(attributes)) continue;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(body));
    hashes.add(`'sha256-${btoa(String.fromCharCode(...new Uint8Array(digest)))}'`);
  }
  return `default-src 'none'; script-src ${["'self'", ...hashes].join(' ')}; style-src 'self'; style-src-attr 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === `www.${DOMAIN}`) {
      url.hostname = DOMAIN;
      return new Response(null, { status: 301, headers: { Location: url.href } });
    }
    const file = await env.ASSETS.fetch(request);
    const page = file.body && (file.headers.get('Content-Type') || '').includes('text/html') ? await file.text() : null;
    const response = new Response(page ?? file.body, file);
    for (const [name, value] of Object.entries(HEADERS)) response.headers.set(name, value);
    if (page !== null) response.headers.set('Content-Security-Policy', await policy(page));
    if (file.ok && url.pathname.startsWith('/assets/') && url.searchParams.has('v')) response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    if (file.ok && url.pathname.startsWith('/fonts/')) response.headers.set('Cache-Control', 'public, max-age=2592000');
    return response;
  },
};
