# kamiltrela.com

[![Deploy](https://github.com/kamiltrela/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/kamiltrela/portfolio/actions/workflows/deploy.yml)

Live at **[kamiltrela.com](https://kamiltrela.com)**.

My portfolio site: a minimalist Next.js + TypeScript app that lists my projects, with a short case study for each one.

**Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4. Runs as a standalone Node server in Docker behind Caddy on my own VPS. See [vps-infrastructure](https://github.com/kamiltrela/vps-infrastructure).

## Editing content

All copy lives in `src/content/`:

- `site.ts` has the name, intro, contact links and CV path.
- `projects.ts` has one entry per project, including its case study. Set `status` to `"live"` and the live demo link appears.

Put the CV at `public/cv.pdf` and project screenshots in `public/projects/` (WebP, about 1200 px wide, with `width` and `height` set to match in `projects.ts`). Link-preview images for social sites are generated at build time from the same content (`opengraph-image.tsx`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # content checks (Vitest)
npm run build
npm run test:e2e   # browser smoke tests against the production build (Playwright)
```

## Tests

- **Content checks** (`tests/`): unique slugs, every project has a full case study and a source link, live projects have a demo link, screenshots exist and their declared size matches the file, and the CV is a real PDF.
- **Smoke tests** (`e2e/`), run on a desktop and a phone viewport: every project is listed and its case study opens, screenshots load, no page scrolls sideways on mobile, there are no console errors, every internal link, image, link-preview image and the CV return 200, and unknown projects show the not-found page with `noindex`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which does four things:

1. Runs the CI checks: lint, type check, content tests, build and browser smoke tests.
2. Builds the Docker image and pushes it to `ghcr.io/kamiltrela/portfolio`.
3. If the repo variable `DEPLOY_ENABLED` is `true`, copies `compose.yml` to `/opt/apps/portfolio` on the VPS and runs `docker compose pull && up -d`.
4. Checks `HEALTHCHECK_URL` (`https://kamiltrela.com/api/health`).

The container is called `portfolio` and joins the shared `web` network, so Caddy reaches it at `portfolio:3000`.

The deploy needs the repo secrets `VPS_HOST`, `VPS_SSH_KEY` and `VPS_KNOWN_HOSTS`, plus the variables `DEPLOY_ENABLED=true` and `HEALTHCHECK_URL`.

## Part of kamiltrela.com

Every project runs on one self-managed VPS. The others:

- **Uptime monitor**: [status.kamiltrela.com](https://status.kamiltrela.com) · [source](https://github.com/kamiltrela/uptime-monitor)
- **Helpdesk**: [helpdesk.kamiltrela.com](https://helpdesk.kamiltrela.com) · [source](https://github.com/kamiltrela/helpdesk)
- **Log explorer**: [logs.kamiltrela.com](https://logs.kamiltrela.com) · [source](https://github.com/kamiltrela/log-explorer)
- **Infrastructure and Grafana**: [grafana.kamiltrela.com](https://grafana.kamiltrela.com) · [source](https://github.com/kamiltrela/vps-infrastructure)
