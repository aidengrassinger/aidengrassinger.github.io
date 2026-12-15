// Turns selected Obsidian notes into DRAFT portfolio entries.
//
// Private by default: a note is only touched when its frontmatter says
//   portfolio: public
// and only text between these two markers is copied:
//   %% portfolio:start %%
//   ...public write-up...
//   %% portfolio:end %%
// (%% ... %% is an Obsidian comment, so the markers stay hidden in Obsidian.)
//
// Optional frontmatter fields copied into the entry (prefix them with portfolio_):
//   portfolio_title, portfolio_summary, portfolio_category, portfolio_status,
//   portfolio_started, portfolio_tech (list), portfolio_role, portfolio_ai (true/false),
//   portfolio_slug
//
// Usage:
//   npm run import:obsidian -- --vault "D:/Obsidian Vault/AI VAULT"
//   (or set OBSIDIAN_VAULT). Add --dry to preview without writing.
//
// Every imported entry is written with `draft: true`, scanned by the privacy
// rules, and listed in obsidian-import-report.md (gitignored). The file is named
// <slug>.draft.md, which git ignores. Review it, set `draft: false` and rename it
// to <slug>.md to publish.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const vault = args[args.indexOf('--vault') + 1] && args.includes('--vault') ? args[args.indexOf('--vault') + 1] : process.env.OBSIDIAN_VAULT;
const dry = args.includes('--dry');
if (!vault || !existsSync(vault)) {
  console.error('Give the vault folder: npm run import:obsidian -- --vault "D:/path/to/vault"');
  process.exit(1);
}

const CATS = ['cybersecurity', 'homelab', 'software', 'engineering', 'game-dev', '3d-printing', 'hardware'];
const STATUSES = ['completed', 'in-progress', 'experimental', 'planned'];
const SKIP = new Set(['.obsidian', '.backups', '.trash', 'node_modules', '.git']);

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (SKIP.has(f)) continue;
    const p = join(dir, f);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (f.endsWith('.md')) out.push(p);
  }
  return out;
}

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const fm = {};
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      let v = kv[2].trim();
      if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
      else v = v.replace(/^["']|["']$/g, '');
      fm[key] = v === '' ? [] : v;
    } else if (key && /^\s*-\s+/.test(line)) {
      if (!Array.isArray(fm[key])) fm[key] = [];
      fm[key].push(line.replace(/^\s*-\s+/, '').replace(/^["']|["']$/g, ''));
    }
  }
  return fm;
}

// Remove Obsidian-only syntax that would break or leak on the public site.
function clean(md) {
  return md
    .replace(/%%[\s\S]*?%%/g, '') // other comments
    .replace(/!\[\[[^\]]+\]\]/g, '') // embeds (attachments are never copied)
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2') // [[note|label]] -> label
    .replace(/\[\[([^\]]+)\]\]/g, (_, n) => n.split('/').pop()) // [[note]] -> note
    .replace(/^> \[!(\w+)\][^\n]*\n?/gm, '') // callout headers
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 60);
const yamlStr = (s) => JSON.stringify(String(s));

const report = [`# Obsidian import report`, ``, `Vault: (local path not recorded)`, `Run: ${new Date().toISOString()}`, ``];
let made = 0;

for (const file of walk(vault)) {
  const text = readFileSync(file, 'utf8');
  const fm = frontmatter(text);
  if (String(fm.portfolio || '').toLowerCase() !== 'public') continue;
  const name = relative(vault, file).replace(/\\/g, '/');
  const block = text.match(/%%\s*portfolio:start\s*%%([\s\S]*?)%%\s*portfolio:end\s*%%/);
  if (!block) { report.push(`- SKIPPED ${name}: no %% portfolio:start %% ... %% portfolio:end %% block`); continue; }

  const title = fm.portfolio_title || basename(file, '.md');
  const slug = fm.portfolio_slug || slugify(title);
  const category = CATS.includes(fm.portfolio_category) ? fm.portfolio_category : 'software';
  const status = STATUSES.includes(fm.portfolio_status) ? fm.portfolio_status : 'in-progress';
  const tech = Array.isArray(fm.portfolio_tech) ? fm.portfolio_tech : fm.portfolio_tech ? [fm.portfolio_tech] : [];
  const started = /^\d{4}(-\d{2})?$/.test(fm.portfolio_started || '') ? fm.portfolio_started : new Date().toISOString().slice(0, 7);
  const body = clean(block[1]);
  // *.draft.md is gitignored, so an unreviewed import can't reach the public repo.
  const out = join(ROOT, 'src/content/projects', `${slug}.draft.md`);
  if (existsSync(out) || existsSync(join(ROOT, 'src/content/projects', `${slug}.md`))) {
    report.push(`- KEPT ${name}: ${slug} already exists; your edits are kept. Delete the file to re-import`);
    continue;
  }
  const md = [
    '---',
    `title: ${yamlStr(title)}`,
    `summary: ${yamlStr(fm.portfolio_summary || 'TODO: one-sentence summary')}`,
    `category: ${category}`,
    `status: ${status}`,
    `started: "${started}"`,
    `verified: ${new Date().toISOString().slice(0, 10)}`,
    `tech: [${tech.map(yamlStr).join(', ')}]`,
    `role: ${yamlStr(fm.portfolio_role || 'TODO: what I personally did')}`,
    `aiAssisted: ${String(fm.portfolio_ai).toLowerCase() === 'true'}`,
    'draft: true',
    '---',
    '',
    body,
    '',
  ].join('\n');
  if (!dry) writeFileSync(out, md);
  made++;
  report.push(`- ${dry ? 'WOULD WRITE' : 'WROTE'} src/content/projects/${slug}.draft.md  (from ${name}, draft)`);
}

writeFileSync(join(ROOT, 'obsidian-import-report.md'), report.join('\n') + '\n');
console.log(`${made} note(s) ${dry ? "would be " : ""}imported as drafts. See obsidian-import-report.md`);
if (made && !dry) {
  try {
    execFileSync(process.execPath, [join(ROOT, 'scripts/privacy-check.mjs')], { stdio: 'inherit' });
  } catch {
    console.error('\nThe imported drafts contain something private. Fix them before publishing.');
    process.exit(1);
  }
}
