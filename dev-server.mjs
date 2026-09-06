// Local full-stack dev runner: serves public/ AND routes /api/* to the same serverless
// handlers Vercel will run, backed by real Neon (via --env-file=.env).
// Usage: npm run dev:local   →   http://localhost:8090
// This is only for local testing/"run at home"; production uses Vercel's own runtime.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize, extname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, 'public');
const PORT = process.env.PORT || 8090;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

// Lazy-load handlers so a syntax error in one doesn't take the whole server down at boot.
async function handlerFor(pathname) {
  if (pathname === '/api/state') return { mod: './api/state.js', query: {} };
  if (pathname === '/api/picks') return { mod: './api/picks.js', query: {} };
  if (pathname === '/api/notes') return { mod: './api/notes.js', query: {} };
  if (pathname === '/api/funding') return { mod: './api/funding.js', query: {} };
  if (pathname === '/api/custom-universities') return { mod: './api/custom-universities.js', query: {} };
  const cu = pathname.match(/^\/api\/custom-universities\/([^/]+)$/);
  if (cu) return { mod: './api/custom-universities/[slug].js', query: { slug: decodeURIComponent(cu[1]) } };
  const m = pathname.match(/^\/api\/details\/([^/]+)\/([^/]+)$/);
  if (m) return { mod: './api/details/[slug]/[area].js', query: { slug: decodeURIComponent(m[1]), area: decodeURIComponent(m[2]) } };
  const r = pathname.match(/^\/api\/research\/([^/]+)$/);
  if (r) return { mod: './api/research/[slug].js', query: { slug: decodeURIComponent(r[1]) } };
  const lc = pathname.match(/^\/api\/living-costs\/([^/]+)$/);
  if (lc) return { mod: './api/living-costs/[slug].js', query: { slug: decodeURIComponent(lc[1]) } };
  const sc = pathname.match(/^\/api\/scholarships\/([^/]+)$/);
  if (sc) return { mod: './api/scholarships/[slug].js', query: { slug: decodeURIComponent(sc[1]) } };
  return null;
}

function makeRes(nodeRes) {
  return {
    statusCode: 200,
    setHeader: (k, v) => nodeRes.setHeader(k, v),
    status(code) { this.statusCode = code; return this; },
    json(obj) {
      nodeRes.writeHead(this.statusCode, { 'Content-Type': 'application/json' });
      nodeRes.end(JSON.stringify(obj));
    },
  };
}

function readBody(nodeReq) {
  return new Promise((resolve) => {
    let raw = '';
    nodeReq.on('data', (c) => (raw += c));
    nodeReq.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); }
    });
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  // ---- API ----
  if (pathname.startsWith('/api/')) {
    const route = await handlerFor(pathname);
    if (!route) { res.writeHead(404).end('Not found'); return; }
    try {
      const { default: handler } = await import(route.mod);
      const body = req.method === 'GET' ? {} : await readBody(req);
      const shimReq = { method: req.method, headers: req.headers, query: route.query, body };
      await handler(shimReq, makeRes(res));
    } catch (e) {
      console.error('handler error:', e);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Server error (see terminal).' }));
    }
    return;
  }

  // ---- static ----
  let rel = pathname === '/' ? '/index.html' : pathname;
  const filePath = normalize(join(PUBLIC, rel));
  if (!filePath.startsWith(PUBLIC)) { res.writeHead(403).end('Forbidden'); return; }
  try {
    const data = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`University Selector (full stack) → http://localhost:${PORT}`);
  console.log(process.env.DATABASE_URL ? '  DB: connected via .env' : '  WARNING: no DATABASE_URL — API will error');
});
