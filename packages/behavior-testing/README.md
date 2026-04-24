# @prakashgbid/behavior-testing

Playwright-based behavioral contract testing framework.

## When to use
- Cross-site behavioral contracts (every site must have an H1, nav, footer)
- URL contract testing (route must return 200 or redirect to X)
- Regression prevention across site templates

## Status
🚧 **Stub** — implementation ships in Phase 2 (migrated from `plugins/behavior-suite`).

## API (planned)

```ts
import { runBehaviorSuite, checkURLContract } from '@prakashgbid/behavior-testing';

const results = await runBehaviorSuite({
  baseURL: 'https://poker-zeno.com',
  contracts: [homePageContract, navigationContract],
});
```
