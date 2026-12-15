// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Where the site is served. Change these two values (or set the env vars)
// when the GitHub Pages address is decided. See docs/MAINTAINING.md.
//   User/org site  (name.github.io)        -> SITE_URL=https://name.github.io  BASE_PATH=/
//   Project site   (name.github.io/repo)   -> SITE_URL=https://name.github.io  BASE_PATH=/repo
const SITE_URL = process.env.SITE_URL || 'https://aidengrassinger.github.io';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
