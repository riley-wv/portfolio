// A small static server for looking at dist/ on this machine only.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' };
export function serve(dir, port) {
  const root = fileURLToPath(dir);
  const server = createServer(async (req, res) => {
    const send = async (code, file) => { const body = await readFile(file); res.writeHead(code, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(body) };
    try {
      let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (path.endsWith('/')) path += 'index.html';
      else if (!extname(path)) { res.writeHead(301, { location: path + '/' }); return res.end() }
      await send(200, join(root, path));
    } catch { await send(404, join(root, '404.html')).catch(() => res.end()) }
  });
  return new Promise(ok => server.listen(port, '127.0.0.1', () => { console.log(`http://localhost:${server.address().port}`); ok(server) }));
}
