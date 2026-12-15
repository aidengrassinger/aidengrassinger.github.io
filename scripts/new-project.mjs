// Creates a new project entry from a template.
//   npm run new -- "My Project Title" --category homelab --status in-progress
import { writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const title = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!title) {
  console.error('Usage: npm run new -- "Project title" [--category homelab] [--status in-progress]');
  console.error('Categories: cybersecurity, homelab, software, engineering, game-dev, 3d-printing, hardware');
  console.error('Statuses: completed, in-progress, experimental, planned');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-');
const file = join(ROOT, 'src/content/projects', `${slug}.draft.md`); // gitignored until renamed
if (existsSync(file) || existsSync(file.replace(/\.draft\.md$/, '.md'))) { console.error(`Already exists: ${file}`); process.exit(1); }
const today = new Date().toISOString().slice(0, 10);

writeFileSync(file, `---
title: ${JSON.stringify(title)}
summary: One sentence about what it is and why it matters.
category: ${opt('category', 'software')}
status: ${opt('status', 'in-progress')}
started: "${today.slice(0, 7)}"
verified: ${today}
tech: []
role: What I personally did. Be specific.
aiAssisted: false
builtOn: []
challenges: []
results: []
lessons: []
# repo: https://github.com/AGames21/your-repo
# link: https://example.com
# cover: /images/projects/${slug}.png
featured: false
resume: false
draft: true
---

## Overview

What it is, who it's for, and what problem it solves.

## How it works

## What's next
`);
console.log(`Created src/content/projects/${slug}.draft.md (git ignores it). Fill it in, set draft: false, then rename it to ${slug}.md.`);
