# Architecture Migration Plan

8-phase plan to migrate all shared code from per-project monoliths to `@prakashgbid/*` packages.

## Phase Overview

| Phase | Name | Hours Est. | Status | Depends On |
|-------|------|-----------|--------|------------|
| 1 | Framework monorepo bootstrap | 2-4h | ✅ Complete | — |
| 2 | Extract Tier 1 from Conductor | 6-10h | 🔜 Next | Phase 1 |
| 3 | Extract Tier 2 from plugins/ | 4-8h | ⏳ Pending | Phase 2 |
| 4 | Extract Tier 3 (site building blocks) | 6-10h | ⏳ Pending | Phase 2, 3 |
| 5 | Integrate poker-zeno → @prakashgbid/* | 4-6h | ⏳ Pending | Phase 4 |
| 6 | Integrate roulette-community → @prakashgbid/* | 4-6h | ⏳ Pending | Phase 4 |
| 7 | create-prakash-site full implementation | 6-8h | ⏳ Pending | Phase 4 |
| 8 | ESLint boundary rules full implementation | 3-5h | ⏳ Pending | Phase 1 |

---

## Phase 1 — Framework Monorepo Bootstrap
**Status:** ✅ Complete
**Exit criteria:** Repo exists, all stubs compile, CI green, PR #1 merged.
**Commit checkpoint:** `feat: bootstrap prakash-framework monorepo with all package stubs`

## Phase 2 — Extract Tier 1 from Conductor
**Status:** 🔜 Next
**Source:** `conductor/packages/{logger,events,event-bus,test-kit,events-taxonomy}/`
**Target:** `packages/{logger,events,metrics,tracing,errors,config,secrets,test-kit}/`
**Work:**
1. Copy real implementation from `conductor/packages/logger` → `packages/logger/src/`
2. Copy `conductor/packages/events` → `packages/events/src/`
3. Implement `packages/metrics`, `packages/tracing`, `packages/config`, `packages/secrets` (no existing source; write fresh)
4. Update `conductor` to depend on `@prakashgbid/logger` etc. (replace local implementations)
5. Publish `v0.1.0` of all Tier 1 packages

**Hours estimate:** 6-10h
**Exit criteria:** All Tier 1 tests pass, Conductor imports from `@prakashgbid/*`, v0.1.0 published.
**Commit checkpoint:** Per-package: `feat(logger): migrate implementation from conductor`

## Phase 3 — Extract Tier 2 from plugins/
**Status:** ⏳ Pending (depends on Phase 2)
**Source:** `plugins/{behavior-suite,secrets-broker,completeness-sentinel}/`
**Target:** `packages/{behavior-testing,accessibility,brand-lock,seo-kit,image-provider,content-engine,dev-inspector,analytics,build-runner}/`
**Work:**
1. `plugins/behavior-suite` → `packages/behavior-testing`
2. Write fresh: `packages/accessibility`, `packages/brand-lock`, `packages/seo-kit`, `packages/image-provider`, `packages/content-engine`, `packages/dev-inspector`, `packages/analytics`, `packages/build-runner`
3. Publish v0.1.0

**Hours estimate:** 4-8h
**Exit criteria:** All Tier 2 packages have real implementations, tests pass, v0.1.0 published.

## Phase 4 — Extract Tier 3 (Site Building Blocks)
**Status:** ⏳ Pending (depends on Phases 2+3)
**Source:** Derive from existing site code in `poker-zeno/`, `roulette-community/`
**Target:** `packages/{next-baseline,site-ui-primitives,site-ui-themeable,cf-pages-deploy,site-config,site-testing,eslint-config}/`
**Work:**
1. Extract shared Next.js config → `next-baseline`
2. Extract shared UI components → `site-ui-primitives` + `site-ui-themeable`
3. Write fresh: `cf-pages-deploy`, `site-config`, `site-testing`
4. Publish v0.1.0

**Hours estimate:** 6-10h

## Phase 5 — Integrate poker-zeno
**Status:** ⏳ Pending (depends on Phase 4)
**Work:** Replace all local implementations in `poker-zeno` with `@prakashgbid/*` imports.
**Hours estimate:** 4-6h
**Exit criteria:** `poker-zeno` has zero duplicated infrastructure code.

## Phase 6 — Integrate roulette-community
**Status:** ⏳ Pending (depends on Phase 4)
**Work:** Same as Phase 5 for `roulette-community`.
**Hours estimate:** 4-6h

## Phase 7 — create-prakash-site Full Implementation
**Status:** ⏳ Pending (depends on Phase 4)
**Work:** Full CLI: `new <name>`, `list-templates`, interactive prompts, file generation.
**Hours estimate:** 6-8h

## Phase 8 — ESLint Boundary Rules
**Status:** ⏳ Pending (can run parallel to Phase 5/6)
**Work:** Implement `createTierBoundaryConfig()` using `eslint-plugin-boundaries` or custom rules.
**Hours estimate:** 3-5h

---

## Dependency DAG

```
Phase 1 (bootstrap)
    ↓
Phase 2 (T1 extract) ←── can parallel with Phase 8 (ESLint rules)
    ↓
Phase 3 (T2 extract)
    ↓
Phase 4 (T3 extract)
    ↓
Phase 5 (poker-zeno) ←── can parallel with Phase 6 (roulette-community)
    ↓
Phase 7 (create-prakash-site)
```

Phases 5 and 6 can run in parallel after Phase 4 completes.
Phase 8 can start after Phase 1 and run in parallel to Phases 2-6.
