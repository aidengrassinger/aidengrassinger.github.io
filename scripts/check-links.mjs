// Checks every link and image in the built site (dist/).
//   npm run check:links               internal links only (fast, offline)
//   npm run check:links -- --external also checks external URLs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const external = process.argv.includes('--external');
const SITE = (process.env.SITE_URL || 'https://aidengrassinger.github.io').replace(/\/$/, '');
if (!existsSync(DIST)) { console.error('Run `npm run build` first.'); process.exit(1); }

const pages = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) pages.push(p);
  }
})(DIST);

const broken = [];
const externals = new Map();
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const pageUrl = '/' + relative(DIST, dirname(page)).replace(/\\/g, '/') + '/';
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(mailto:|tel:|data:|#|javascript:)/.test(raw)) continue;
    if (/^https?:\/\//.test(raw)) { if (!raw.startsWith(SITE) && !externals.has(raw)) externals.set(raw, relative(DIST, page)); continue; }
    let path = raw.split('#')[0].split('?')[0];
    if (!path) continue;
    path = path.startsWith('/') ? path : posix.normalize(base + pageUrl.replace(/^\//, '') + path);
    if (!path.startsWith(base)) { broken.push(`${relative(DIST, page)} -> ${raw} (outside base ${base})`); continue; }
    let file = join(DIST, decodeURIComponent(path.slice(base.length)));
    if (path.endsWith('/')) file = join(file, 'index.html');
    if (!existsSync(file) && !existsSync(file + '.html') && !existsSync(join(file, 'index.html'))) broken.push(`${relative(DIST, page)} -> ${raw}`);
  }
}

if (external) {
  for (const [link, from] of externals) {
    try {
      let res = await fetch(link, { method: 'HEAD', redirect: 'follow' });
      if (res.status === 405 || res.status === 403) res = await fetch(link, { redirect: 'follow' });
      if (res.status >= 400 && res.status !== 999 /* LinkedIn blocks bots */) broken.push(`${from} -> ${link} (HTTP ${res.status})`);
    } catch (e) { broken.push(`${from} -> ${link} (${e.message})`); }
  }
}

console.log(`Checked ${pages.length} pages${external ? ` and ${externals.size} external links` : ` (${externals.size} external links skipped; add --external)`}.`);
if (broken.length) { console.error(`Broken links (${broken.length}):\n  ` + broken.join('\n  ')); process.exit(1); }
console.log('All links OK.');
