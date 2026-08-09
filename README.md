# prakash-framework

Reusable packages + site scaffolding for `prakashgbid`'s multi-site platform.

## 5-Tier Topology

| Tier | Purpose | Packages |
|------|---------|---------|
| **T1 — Infrastructure** | Cross-cutting concerns: logging, events, metrics, tracing, errors, config, secrets, test-kit | `@prakashgbid/logger`, `events`, `metrics`, `tracing`, `errors`, `config`, `secrets`, `test-kit` |
| **T2 — Quality & Dev** | Testing, a11y, brand enforcement, SEO, images, content, analytics, build | `@prakashgbid/behavior-testing`, `accessibility`, `brand-lock`, `seo-kit`, `image-provider`, `content-engine`, `dev-inspector`, `analytics`, `build-runner` |
| **T3 — Site Building Blocks** | Next.js baseline, UI primitives, theming, CF deploy, site config, testing | `@prakashgbid/next-baseline`, `site-ui-primitives`, `site-ui-themeable`, `cf-pages-deploy`, `site-config`, `site-testing`, `eslint-config` |
| **T4 — Site Templates** | *(Phase 4)* Opinionated templates per site category | — |
| **T5 — Sites** | Actual sites scaffolded via `create-prakash-site` | `poker-zeno`, `roulette-community`, etc. |

## Architecture Migration Plan

See [`plans/ARCHITECTURE-MIGRATION.md`](plans/ARCHITECTURE-MIGRATION.md) for the 8-phase migration roadmap.

## GitHub Packages Registry

All `@prakashgbid/*` packages are published to GitHub Packages.

### Setup for consumers

1. Add `.npmrc` to your project:
   ```
   @prakashgbid:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${NPM_TOKEN}
   ```

2. Set `NPM_TOKEN` in your environment (GitHub PAT with `read:packages` scope).

### Publishing (maintainers)

1. Set repository secret `NPM_TOKEN` (GitHub PAT with `write:packages` scope).
2. Create a changeset: `pnpm changeset`
3. Merge to `main` → release workflow runs automatically.

## Development

```bash
# Install
pnpm install

# Build all packages
pnpm build

# Test all packages
pnpm test

# Typecheck
pnpm typecheck

# Lint
pnpm lint
```
