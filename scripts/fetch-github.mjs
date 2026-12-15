// Refreshes src/data/github.json with PUBLIC metadata for every repo that a
// project links in its `repo:` field. Only repos you list are fetched, so
// unrelated or private repos never show up on the site.
//
//   npm run github            fail loudly on errors
//   node scripts/fetch-github.mjs --soft   keep the old file if GitHub is unreachable (CI)
//
// Optional: set GITHUB_TOKEN for a higher rate limit. In GitHub Actions the
// built-in token is used. Never commit a token.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PROJECTS = join(ROOT, 'src/content/projects');
const OUT = join(ROOT, 'src/data/github.json');
const soft = process.argv.includes('--soft');

const repos = new Set();
for (const f of readdirSync(PROJECTS).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(join(PROJECTS, f), 'utf8');
  const fm = text.split(/^---\s*$/m)[1] || '';
  const m = fm.match(/^repo:\s*["']?https:\/\/github\.com\/([^/\s"']+\/[^/\s"'#?]+)/m);
  if (m) repos.add(m[1]);
}

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site-builder' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function gh(path) {
  const res = await fetch(`https://api.github.com/${path}`, { headers });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${path}`);
  return res.json();
}

async function main() {
  const out = { fetchedAt: new Date().toISOString(), repos: {} };
  for (const full of [...repos].sort()) {
    const r = await gh(`repos/${full}`);
    if (!r) { console.warn(`skip ${full}: not found or private`); continue; }
    if (r.private) { console.warn(`skip ${full}: private`); continue; }
    const [languages, releases] = await Promise.all([
      gh(`repos/${full}/languages`),
      gh(`repos/${full}/releases?per_page=1`),
    ]);
    const rel = Array.isArray(releases) && releases[0];
    out.repos[full.toLowerCase()] = {
      fullName: r.full_name,
      description: r.description,
      language: r.language,
      languages: languages || {},
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      latestRelease: rel ? { tag: rel.tag_name, date: rel.published_at, url: rel.html_url } : null,
      topics: r.topics || [],
      url: r.html_url,
    };
    console.log(`ok   ${full}`);
  }
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log(`wrote ${Object.keys(out.repos).length} repos to src/data/github.json`);
}

main().catch((err) => {
  if (soft) {
    console.warn(`GitHub refresh skipped (${err.message}); keeping the existing github.json`);
    process.exit(0);
  }
  console.error(err);
  process.exit(1);
});
