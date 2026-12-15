// Privacy gate. Runs before and after every build (npm run build) and in CI.
// Fails if public content contains anything that looks private:
// private IPs, MAC addresses, unknown emails, phone numbers, street addresses,
// secrets/tokens, home dynamic-DNS hostnames, local Windows paths, or
// confidential program names. Images are checked for EXIF metadata.
//
//   node scripts/privacy-check.mjs          scan source (src, public, docs, README)
//   node scripts/privacy-check.mjs --dist   scan the built site in dist/
//
// False positive? Put the text `privacy-ok` on the same line to allow it.
// Words that must never appear (confidential names, personal details) are kept out
// of this public file. Put them in .privacy-local.json (gitignored):
//   { "terms": ["word one", "word two"] }
// In CI they come from the PRIVACY_TERMS secret, one term per line.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const dist = process.argv.includes('--dist');
const targets = dist ? ['dist'] : ['src', 'public', 'docs', 'README.md'];
const SELF = 'scripts/privacy-check.mjs';

const profile = JSON.parse(readFileSync(join(ROOT, 'src/data/profile.json'), 'utf8'));
const allowedEmails = new Set([profile.email.toLowerCase(), 'noreply@github.com']);

const RULES = [
  ['private IPv4 address', /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/],
  ['MAC address', /\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/i],
  ['phone number', /(?:\(\d{3}\)\s?|\b\d{3}[ .-])\d{3}[ .-]\d{4}\b/],
  ['street address', /\b\d{2,6}\s+(?:[NSEW]\.?\s+)?[A-Z][a-z]+(?:\s[A-Z][a-z]+)?\s+(?:Street|St|Road|Rd|Avenue|Ave|Drive|Dr|Lane|Ln|Court|Ct|Boulevard|Blvd|Terrace|Ter|Place|Pl|Circle|Cir)\b\.?/],
  ['state + ZIP code', /\b(?:AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\s+\d{5}(?:-\d{4})?\b/],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{20,}/],
  ['API key', /\b(?:sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|xox[abprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{30,})/],
  ['private key block', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['secret assignment', /\b(?:api[_-]?key|secret|token|password|passwd)\b\s*[:=]\s*["'][^"'\s]{8,}["']/i],
  ['home dynamic-DNS hostname', /\b[\w.-]+\.(?:kozow\.com|dynu\.(?:com|net)|duckdns\.org|ddns\.net|no-ip\.(?:org|com|biz)|hopto\.org|zapto\.org)\b/i],
  ['local Windows user path', /\b[A-Z]:[\\/]+Users[\\/]+[^\\/\s"'<>]+/i],
];

const blocked = [];
const localFile = join(ROOT, '.privacy-local.json');
if (existsSync(localFile)) blocked.push(...(JSON.parse(readFileSync(localFile, 'utf8')).terms || []));
if (process.env.PRIVACY_TERMS) blocked.push(...process.env.PRIVACY_TERMS.split(/\r?\n/));
for (const raw of blocked) {
  const t = raw.trim();
  if (!t) continue;
  const esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Whole-word match, so a short term does not hit inside longer words.
  RULES.push(['blocked term', new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, 'i')]);
}

const TEXT = new Set(['.md', '.mdx', '.astro', '.ts', '.js', '.mjs', '.json', '.css', '.html', '.svg', '.txt', '.xml', '.yml', '.yaml']);
const SKIP_DIRS = new Set(['node_modules', '.git', '.astro']);
const problems = [];

function walk(p) {
  const abs = join(ROOT, p);
  if (!existsSync(abs)) return;
  const st = statSync(abs);
  if (st.isDirectory()) {
    for (const f of readdirSync(abs)) if (!SKIP_DIRS.has(f)) walk(join(p, f));
    return;
  }
  const rel = relative(ROOT, abs).replace(/\\/g, '/');
  if (rel === SELF) return;
  const ext = extname(abs).toLowerCase();
  if (TEXT.has(ext)) return scanText(rel, readFileSync(abs, 'utf8'));
  if (['.jpg', '.jpeg', '.png', '.webp', '.heic'].includes(ext)) return scanImage(rel, readFileSync(abs));
}

function scanText(rel, text) {
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (line.includes('privacy-ok')) return;
    // Minified build output can be one huge line; check in chunks.
    for (const [name, re] of RULES) {
      const m = line.match(re);
      if (m) problems.push(`${rel}:${i + 1}  ${name}: "${m[0].slice(0, 60)}"`);
    }
    for (const m of line.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)) {
      const email = m[0].toLowerCase();
      if (allowedEmails.has(email) || /@(?:example\.(?:com|org)|users\.noreply\.github\.com)$/.test(email)) continue;
      if (/\.(?:png|jpe?g|svg|webp|css|js)$/.test(email)) continue; // e.g. image@2x.png
      problems.push(`${rel}:${i + 1}  unlisted email address: "${m[0]}"`);
    }
  });
}

function scanImage(rel, buf) {
  const hasExif = buf.includes(Buffer.from('Exif\0\0')) || buf.includes(Buffer.from('eXIf'));
  const hasGps = buf.includes(Buffer.from('GPS'));
  if (hasExif) problems.push(`${rel}  image has EXIF metadata${hasGps ? ' (may include GPS location)' : ''}. Strip it before publishing.`);
}

for (const t of targets) walk(t);

if (problems.length) {
  console.error(`\nPrivacy check FAILED (${dist ? 'dist' : 'source'}): ${problems.length} issue(s)\n`);
  for (const p of problems) console.error('  ' + p);
  console.error('\nFix these, or add `privacy-ok` on the line if it is a false positive.\n');
  process.exit(1);
}
console.log(`Privacy check passed (${dist ? 'built site' : 'source'}).`);
