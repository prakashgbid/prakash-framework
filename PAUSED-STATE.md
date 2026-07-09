# PAUSED-STATE — prakash-framework

> **PAUSED 2026-07-08.** Focus shifted to Stolution. This is a lightweight archive doc — the honest read is that **this repo was largely superseded by `caia`**. See §5.

## What this repo is (or was intended to be)

`prakash-framework` was set up as a **monorepo of reusable packages + site scaffolding for the multi-site platform** — the T1–T5 tier ladder that later showed up in `caia` almost verbatim:

- **T1 — Infrastructure:** `@prakashgbid/logger`, `events`, `metrics`, `tracing`, `errors`, `config`, `secrets`, `test-kit`
- **T2 — Quality & Dev:** `behavior-testing`, `accessibility`, `brand-lock`, `seo-kit`, `image-provider`, `content-engine`, `dev-inspector`, `analytics`, `build-runner`
- **T3 — Site Building Blocks:** `next-baseline`, `site-ui-primitives`, `site-ui-themeable`, `cf-pages-deploy`, `site-config`, `site-testing`, `eslint-config`
- **T4 — Site Templates:** Phase 4, never built
- **T5 — Sites:** `poker-zeno`, `roulette-community`, etc.

Also planned: `create-prakash-site` CLI. Publishing target: **GitHub Packages Registry** (`@prakashgbid/*`).

The T1–T3 packages here are the **same names, same layout, and same intent as the `@chiefaia/*` scope** that eventually shipped inside `caia/packages/`. Every T2 package here (analytics, behavior-testing, image-provider, dev-inspector, content-engine) has a `@chiefaia/*` or `@pokerzeno/*` sibling now living in the CAIA monorepo.

## Where we paused

- **Default branch (`main`):** single "initial empty commit" `5379b1f` + a subsequent `chore: version packages` on `changeset-release/main`. **Effectively empty on default.**
- **`feat/phase-1-bootstrap` branch:** where the actual bootstrap lives — `d3dfd8c feat: bootstrap prakash-framework monorepo with all package stubs`. **24 package skeletons, all marked "skeleton" in `MIGRATION-STATUS.md`. Nothing implemented.**
- **`changeset-release/main`:** the automated release-PR branch from Changesets. Also stub-level.
- **Last push:** 2026-04-24 06:25 UT. No activity since.
- **PRs / issues:** 0 / 0.

**Total meaningful work:** package scaffolding only. No functional implementation ever landed. `MIGRATION-STATUS.md` (on the phase-1-bootstrap branch) lists every one of the 24 packages as "skeleton."

## Why this is superseded by `caia`

`caia/MIGRATION-STATUS.md` explicitly lists `prakashgbid/framework` (the earlier name) as: `partial → docs/legacy-framework/`. The note: "Framework was mostly governance docs (ADRs, runbooks, lock specs). Useful bits captured under `docs/`. Repo archived."

Then the actual production versions of these packages shipped inside `caia`:

- `@chiefaia/logger`, `events`, `metrics`, `tracing`, `errors`, `config`, `secrets`, `test-kit` — all live in `caia/packages/`
- `@chiefaia/analytics`, `dev-inspector`, `image-provider`, `content-engine` — all consumed by sister sites (pokerzeno, ROULETTECOMMUNITY) from npm
- Site scaffolding — `caia/templates/site/` and `caia/templates/site-pokerzeno/` provide what `create-prakash-site` was going to provide
- Site-UI primitives — `packages/ui` inside caia

So the T1–T3 packages this repo was going to build were **built somewhere else, under a different scope name (`@chiefaia/*` and `@caia/*`), inside a different monorepo (`caia`).**

## To resume

If you find yourself in this repo, decide first: **does the `@prakashgbid/*` scope still have a role**, or is `@chiefaia/*` / `@caia/*` the only scope going forward?

Options:

1. **Archive this repo.** Recommended default. The work happens in `caia` now. This repo confuses more than it helps.
2. **Repurpose to a public-npm mirror.** If a public-npm subset of the caia primitives is ever needed (open-source consumers, etc.), this repo's `@prakashgbid/*` scope could host the published ones. But CAIA is currently private-first, so this is speculative.
3. **Merge the phase-1-bootstrap work into `main`** so at least the default view of the repo shows something. Only worth doing if you're keeping the repo.

Recommended action on resume: **archive.**

## Related repos

- **`caia`** — where this framework's intent actually shipped. Every T1–T3 slot in this repo's plan has an equivalent in `caia/packages/`.
- **`omnimind`** — earlier autonomous-AI experiment, also superseded by `caia` (being archived in this pause pass).
- **`sats-agents-system`** — sibling early exploration (Tier 2 in this pass).
- **`chiefaia` (old)** — earlier positioning for the same platform, being archived.

## Notes for future me

- **The default branch (`main`) is empty.** All work is on `feat/phase-1-bootstrap`. If you clone and see "nothing here," check the other branches before assuming the repo is a total blank.
- **The 24-package skeletons on the branch are just names + placeholders.** They don't compile-and-run. Do not treat them as real code.
- **The `@prakashgbid/*` scope is real** (would be publishable to GitHub Packages Registry per the README's setup section) but nothing has been published. If you want to publish, you'll need to set `NPM_TOKEN` and land a changeset.
- **This should probably have been Tier 3 (deprecated + archive)** rather than Tier 2. It was labeled Tier 2 in the pause-pass triage; I'm keeping that assignment but flagging the mismatch honestly.

*Written 2026-07-08 during pause pass.*
