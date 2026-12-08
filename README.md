# kamiltrela.com

My portfolio site: a minimalist Next.js + TypeScript app that lists my projects, with a short case study for each one.

**Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4. Runs as a standalone Node server in Docker behind Caddy on my own VPS. See [vps-infrastructure](https://github.com/kamiltrela/vps-infrastructure).

## Editing content

All copy lives in `src/content/`:

- `site.ts` has the name, intro, contact links and CV path.
- `projects.ts` has one entry per project, including its case study. Set `status` to `"live"` and the live demo link appears.

Put the CV at `public/cv.pdf`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which does four things:

1. Lints the app.
2. Builds the Docker image and pushes it to `ghcr.io/kamiltrela/portfolio`.
3. If the repo variable `DEPLOY_ENABLED` is `true`, copies `compose.yml` to `/opt/apps/portfolio` on the VPS and runs `docker compose pull && up -d`.
4. Checks `HEALTHCHECK_URL` (`https://kamiltrela.com/api/health`).

The container is called `portfolio` and joins the shared `web` network, so Caddy reaches it at `portfolio:3000`.

Before the first deploy:
- Add the repo secrets `VPS_HOST`, `VPS_SSH_KEY` and `VPS_KNOWN_HOSTS`, plus the variables `DEPLOY_ENABLED=true` and `HEALTHCHECK_URL`.
- In `vps-infrastructure/caddy/sites/portfolio.caddy`, swap the placeholder `respond` for `reverse_proxy portfolio:3000`.
