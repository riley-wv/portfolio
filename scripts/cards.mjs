// Photographs the pictures people see when a link is shared, and the phone icon, into public/img.
// Run it after changing a project's name, line or picture: pnpm cards. It needs Google Chrome (or set CHROME).
// pnpm cards tsr bts    only does those
import { execFile } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { card, work } from '../src/site.mjs';
import { serve } from './serve.mjs';

const root = fileURLToPath(new URL('../', import.meta.url)), tmp = mkdtempSync(join(tmpdir(), 'cards-'));
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const day = readFileSync(join(root, 'src/site.css'), 'utf8').split('\n').filter(l => l.startsWith('@font-face') || l.startsWith(':root{')).join('\n').replaceAll('swap', 'block');
const page = (css, inner) => `<!DOCTYPE html><meta charset="utf-8"><style>${day}${css}.stars{opacity:0}</style><body>${inner}`;
cpSync(join(root, 'public/img/logos'), join(tmp, 'img/logos'), { recursive: true });
mkdirSync(join(tmp, 'fonts'));
for (const f of ['figtree', 'gabarito']) cpSync(join(root, `node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`), join(tmp, `fonts/${f}.woff2`));

const only = process.argv.slice(2), jobs = [];
for (const id of ['home', ...work.map(w => w.id)]) if (!only.length || only.includes(id)) {
  const { css, inner } = card(id);
  writeFileSync(join(tmp, id + '.html'), page(css, inner));
  jobs.push([id, join(root, `public/img/cards/${id}.png`), '1200,630']);
}
if (!only.length) {
  writeFileSync(join(tmp, 'icon.html'), page('body{margin:0;background:#bfe5ea}svg{display:block;width:180px;height:180px}', readFileSync(join(root, 'public/favicon.svg'), 'utf8')));
  jobs.push(['icon', join(root, 'public/img/touch-icon.png'), '180,180']);
}
mkdirSync(join(root, 'public/img/cards'), { recursive: true });
const server = await serve(pathToFileURL(tmp + '/'), 0), port = server.address().port, run = promisify(execFile);
try {
  await Promise.all([0, 1, 2, 3].map(async n => {
    for (let j; (j = jobs.shift());) await run(chrome, ['--headless', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${join(tmp, 'chrome' + n)}`, '--force-device-scale-factor=1', '--virtual-time-budget=3000', `--window-size=${j[2]}`, `--screenshot=${j[1]}`, `http://127.0.0.1:${port}/${j[0]}.html`], { timeout: 30000 });
  }));
} finally { server.close(); rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }) }
console.log('Done');
