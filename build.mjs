// node build.mjs            writes the site to dist/
// node build.mjs --serve    writes it to .dev/ instead, then shows it at http://localhost:4173
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { DOMAIN } from './src/domain.mjs';
import { home, alone, missing, work } from './src/site.mjs';

const root = new URL('./', import.meta.url), at = p => new URL(p, root);
const serving = process.argv.includes('--serve'), out = serving ? '.dev/' : 'dist/'; // apart, so a running preview never disturbs a build or the tests
const site = serving ? '' : `https://${DOMAIN}`; // full addresses, for search engines and link previews
const put = (path, text) => { const u = at(out + path); mkdirSync(new URL('./', u), { recursive: true }); writeFileSync(u, text) };

rmSync(at(out), { recursive: true, force: true });
cpSync(at('public/'), at(out), { recursive: true });
mkdirSync(at(out + 'fonts/'), { recursive: true });
for (const f of ['figtree', 'gabarito']) cpSync(at(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`), at(`${out}fonts/${f}.woff2`));

const files = {};
for (const f of ['site.css', 'lamp.js', 'house.js', 'alone.js']) {
  const text = readFileSync(at('src/' + f), 'utf8');
  files[f] = `/assets/${f}?v=${createHash('sha256').update(text).digest('hex').slice(0, 8)}`;
  put('assets/' + f, text);
}
const o = { site, v: f => files[f] };
put('index.html', home(o));
for (const w of work) put(`work/${w.id}/index.html`, alone(o, w));
put('404.html', missing(o));
put('robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...work.map(w => `/work/${w.id}/`)].map(p => `<url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${work.length + 2} pages in ${out}${site && ' for ' + site}`);

if (serving) (await import('./scripts/serve.mjs')).serve(at(out), Number(process.env.PORT) || 4173);
