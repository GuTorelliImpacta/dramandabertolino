// Servidor estático mínimo para conferir dist/ localmente. Rode: npm run build && npm start
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain',
};
const root = join(process.cwd(), 'dist');
const port = Number(process.env.PORT || 4173);
// aplica os cabeçalhos globais do vercel.json (CSP etc.) para que o QA local enxergue violações
const cfg = JSON.parse(await readFile(join(process.cwd(), 'vercel.json'), 'utf8'));
const globalHeaders = Object.fromEntries(
  (cfg.headers.find((h) => h.source === '/(.*)')?.headers || []).map((h) => [h.key, h.value])
);

createServer(async (req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    let file = join(root, p);
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { ...globalHeaders, 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    const body = await readFile(join(root, '404.html')).catch(() => 'Não encontrado');
    res.writeHead(404, { ...globalHeaders, 'content-type': 'text/html; charset=utf-8' });
    res.end(body);
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
