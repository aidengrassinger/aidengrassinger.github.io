// Renders public/og.png (social preview image) and public/resume.pdf with a
// local headless Chrome or Edge. Run after `npm run build`:
//   npm run render
// Set BROWSER=/path/to/chrome if yours is not found automatically.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const candidates = [
  process.env.BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) { console.error('No Chrome or Edge found. Set BROWSER=/path/to/chrome'); process.exit(1); }
if (!existsSync(join(ROOT, 'dist/index.html'))) { console.error('Run `npm run build` first.'); process.exit(1); }

const profileDir = mkdtempSync(join(tmpdir(), 'portfolio-render-'));
const flags = [`--user-data-dir=${profileDir}`, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--force-device-scale-factor=1'];
const run = (args) => promisify(execFile)(browser, [...flags, ...args], { timeout: 90000 });

// 1. Social image
await run([`--screenshot=${join(ROOT, 'public/og.png')}`, '--window-size=1200,630', '--virtual-time-budget=8000', pathToFileURL(join(ROOT, 'scripts/og-template.html')).href]);
console.log('wrote public/og.png');

// 2. Resume PDF from the built site in dist/, served by a tiny local static server
const { createServer } = await import('node:http');
const { readFile } = await import('node:fs/promises');
const PORT = 4399;
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.startsWith(base)) p = '/' + p.slice(base.length);
  if (p.endsWith('/')) p += 'index.html';
  try {
    const body = await readFile(join(ROOT, 'dist', p));
    res.writeHead(200, { 'Content-Type': types[p.slice(p.lastIndexOf('.'))] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
try {
  await run([`--print-to-pdf=${join(ROOT, 'public/resume.pdf')}`, '--no-pdf-header-footer', '--virtual-time-budget=3000', `http://127.0.0.1:${PORT}${base}resume/`]);
  console.log('wrote public/resume.pdf  (run `npm run build` again to include it in dist/)');
} finally {
  server.close();
}
