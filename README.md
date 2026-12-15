# Aiden Grassinger: portfolio

Source for my professional portfolio: projects in cybersecurity, homelab infrastructure, software, engineering design, game modding, 3D printing and hardware.

- **Stack:** [Astro](https://astro.build) static site, plain CSS, a little vanilla JavaScript for search and filters. No trackers and no third-party requests.
- **Content:** one Markdown file per project in `src/content/projects/`, write-ups in `src/content/writeups/`, profile, skills and categories as JSON in `src/data/`.
- **Hosting:** GitHub Pages, deployed by GitHub Actions (`.github/workflows/deploy.yml`).
- **Safety:** every build runs a privacy scan before and after building. Anything that looks like a private IP, address, phone number, token or home hostname fails the build.

## Quick start

```sh
npm install
npm run dev        # http://localhost:4321 (drafts are visible here)
npm run build      # privacy check + production build into dist/
npm run preview    # serve dist/
```

How to add projects, import from Obsidian, update the resume and deploy: see [docs/MAINTAINING.md](docs/MAINTAINING.md).
