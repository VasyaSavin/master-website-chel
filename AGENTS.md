# master-website

Static Astro 7 site (Russian-language landing page for a repair service), output: `static`, built to `dist/`. Node >= 22.12.0. No framework integrations — pure `.astro` + Bootstrap 5 SCSS.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Build and verification

`npm run build` runs `validate -> test:unit -> astro build` in order. A broken JSON file or failing unit test blocks the build.

- `npm run validate` — validates every `src/data/*.json` against Zod schemas in `src/validators/schemas.ts` (run via `npx tsx`). Run this alone after editing data files.
- `npm run test:unit` — vitest, single run. Unit tests are co-located in `src/**/*.test.ts`. Run one file: `npx vitest run src/utils/contacts.test.ts`.
- `npm run test:coverage` — enforces 80% thresholds on `src/utils/**` and `src/lib/**`.
- `npm run test:e2e` — Playwright. Its `webServer` runs `npm run preview`, so **`npm run build` must succeed first**. Run one spec against one browser: `npx playwright test tests/homepage.spec.ts --project=chromium-desktop` (projects: chromium-desktop, firefox-desktop, webkit-desktop, mobile-chrome, mobile-safari, tablet).

There is **no lint or typecheck script**. `.eslintrc` exists but ESLint is not installed; `astro check` is unavailable. Format with `npx prettier --write` (config in `.prettierrc`, single quotes, 100 col, LF).

## Content model

All site content lives in JSON files under `src/data/` (contacts, services, portfolio, testimonials, faq, stats, about), imported directly by pages and typed via `src/validators/schemas.ts`. When adding a field, update the Zod schema too, or `validate` fails. Extra business rules enforced by `src/scripts/validate-data.ts`: unique ids in services/portfolio, portfolio ids ascending, testimonial dates not in the future. `doc/GUIDE.md` (Russian) is the end-user content-editing guide — keep it in sync with data changes.

## Config and deployment

- `astro.config.mjs` reads `PUBLIC_BASE` and `PUBLIC_SITE` from env (defaults `/master-website/` and localhost). `.env.development` sets base `/`; `.env.production` targets GitHub Pages (`/master-website/`).
- Deploy is automatic: push to `main` triggers `.github/workflows/deploy.yaml`, which builds with repo vars `PUBLIC_SITE`/`PUBLIC_BASE` and publishes `dist/` to GitHub Pages. Note: the workflow watches `main`, but the repo's production branch is `master` — deploys currently never trigger; fix the workflow or branch naming before relying on auto-deploy.
- Path aliases differ between contexts: `tsconfig.json` defines `@/`, `@components/`, `@layouts/`, `@data/`, `@styles/`, but `vitest.config.ts` only defines `@/`, `@utils/`, `@data/`. Prefer `@/` in test files.

## Git workflow (GitFlow — required)

- Branches: `master` (production), `develop` (integration), thematic branches off `develop` (`feat/...`, `fix/...`, `doc/...`, `test/...`). All changes go through thematic branches; never commit directly to `develop` or `master`.
- Thematic branch commits are always transferred to `develop` **squashed** (`git merge --squash`): all branch commits collapse into a single commit on `develop`.
- Merging into `develop` requires **fast** tests first: `npm run validate && npm run test:unit`.
- Merging into `master` (and `release/*` → `master`) requires **full** tests first: `npm run test:all` (validate + unit + build + e2e).
- The repo also has `initial-branch` and `release/0.0.1rc`; do not use them for new work.

## Conventions

- Commit messages use short prefixes: `feat:`, `fix:`, `test:`, `doc:`.
- Code comments and content are in Russian; keep new user-facing strings Russian.

## Documentation

Astro docs: https://docs.astro.build — relevant guides: [routing](https://docs.astro.build/en/guides/routing/), [Astro components](https://docs.astro.build/en/basics/astro-components/).