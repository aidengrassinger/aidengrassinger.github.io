# Maintaining the portfolio

Everything on the site comes from a few plain files. Edit them, run `npm run build`, push.

| What | Where |
|---|---|
| Projects | `src/content/projects/<slug>.md` (one file each) |
| Write-ups and research | `src/content/writeups/<slug>.md` |
| Name, bio, links, education, experience | `src/data/profile.json` |
| Skills and the projects that prove them | `src/data/skills.json` |
| Areas (category pages) | `src/data/categories.json` |
| Images and diagrams | `public/images/projects/`, `public/diagrams/` |
| GitHub stats (generated) | `src/data/github.json` |

## Add a project

```sh
npm run new -- "My Project" --category homelab --status in-progress
```

This makes `src/content/projects/my-project.draft.md` with `draft: true`. Drafts show in `npm run dev`, never ship to the site, and git ignores `*.draft.md`, so they stay off the public repo too. When it's ready, set `draft: false` and rename it to `my-project.md`.

Field rules (the build checks them):

- `category`: one of `cybersecurity`, `homelab`, `software`, `engineering`, `game-dev`, `3d-printing`, `hardware`. Use `alsoIn: [...]` to show it under more areas.
- `status`: `completed`, `in-progress`, `experimental` or `planned`. The site groups projects by this.
- `role` is required. Say exactly what **I** did.
- `aiAssisted: true` when AI tools wrote a large share of the code or files. The site labels it.
- `builtOn`: third-party code, models or firmware the project uses.
- `results`, `challenges`, `lessons`: short bullet lists.
- `verified`: the date I last checked the entry against real evidence.
- `featured: true` puts it on the home page; `resume: true` puts it on the resume.
- `repo`: a public GitHub URL. Stats (languages, last push, latest release) are pulled in automatically.
- `cover`: an image under `public/`. Photos (`.png`, `.jpg`) show on cards. Diagrams (`.svg`) show on the project page.

## Turn an Obsidian note into a portfolio entry

Notes are **private by default**. To publish part of one:

1. In the note's frontmatter add `portfolio: public` (and optionally `portfolio_title`, `portfolio_summary`, `portfolio_category`, `portfolio_status`, `portfolio_started`, `portfolio_tech`, `portfolio_role`, `portfolio_ai`, `portfolio_slug`).
2. Wrap only the public write-up in Obsidian comment markers:

   ```
   %% portfolio:start %%
   The part that's safe to publish.
   %% portfolio:end %%
   ```

3. Run:

   ```sh
   npm run import:obsidian -- --vault "D:/Obsidian Vault/AI VAULT"
   ```

The importer only reads marked notes, only copies the marked block, strips wiki-links, embeds and comments, never copies attachments, writes the entry as a **draft**, and runs the privacy scan. Its report goes to `obsidian-import-report.md` (gitignored). It writes `<slug>.draft.md` (gitignored) and never overwrites an existing file, so your edits are safe if you run it again. Review the draft, add a `role`, set `draft: false`, then rename it to `<slug>.md`.

## Resume

`/resume/` is generated from `profile.json`, `skills.json` and every project with `resume: true`. To refresh the downloadable PDF (and the social preview image):

```sh
npm run build
npm run render     # writes public/resume.pdf and public/og.png with local Chrome or Edge
npm run build      # include the new files
```

## GitHub data

`npm run github` refreshes `src/data/github.json` for the repos linked in project files. CI refreshes it on every deploy and every Monday. Only repos you link are shown. Private repos are skipped.

## Diagrams

`npm run diagrams` regenerates the data charts (beanbag results, printer limits) from the numbers in `scripts/build-diagrams.mjs`. The architecture and process diagrams are hand-written SVGs in `public/diagrams/`.

## Checks

```sh
npm run check:privacy          # source scan (also runs inside build)
npm run check:links            # internal links in dist/
npm run check:links -- --external
```

The privacy scan blocks private IPs, MAC addresses, unknown emails, phone numbers, street addresses, tokens and keys, home dynamic-DNS hostnames, local Windows paths and confidential program names. It also flags images with EXIF data. For personal words that should never appear (family names, for example) create a local `.privacy-local.json` (gitignored):

```json
{ "terms": ["word one", "word two"] }
```

## Privacy rules for content

- Only systems I own, and only fixed issues. Never publish details of open vulnerabilities on live systems.
- No IP addresses, hostnames, domains of my home services, serial numbers, order numbers or locations more specific than the metro area.
- No screenshots with dashboards, usernames, file paths or other people. Strip EXIF from photos.
- No private conversations, school accounts or other people's personal details.

## Deploying

The site is static, so any GitHub Pages address works. Set two repository variables (Settings → Secrets and variables → Actions → Variables):

| Address | `SITE_URL` | `BASE_PATH` |
|---|---|---|
| `name.github.io` (user or org site) | `https://name.github.io` | `/` |
| `name.github.io/repo` (project site) | `https://name.github.io` | `/repo` |

Then Settings → Pages → Source: **GitHub Actions**. Every push to `main` builds and deploys. The privacy scan runs in CI too, so a leak fails the deploy instead of publishing.
