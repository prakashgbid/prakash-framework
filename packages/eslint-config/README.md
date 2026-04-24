# @prakashgbid/eslint-config

Shared ESLint config with tier boundary enforcement rules.

## When to use
- Setting up ESLint in any package or site within this ecosystem
- Enforcing that T1 packages don't import T2/T3 packages
- Standardizing lint rules across all workspaces

## Status
🚧 **Stub** — implementation ships in Phase 8.

## API (planned)

```ts
// eslint.config.mjs
import { createBaseConfig, createTierBoundaryConfig } from '@prakashgbid/eslint-config';

export default [
  ...createBaseConfig(),
  ...createTierBoundaryConfig(1), // enforce T1 can't import T2/T3
];
```
