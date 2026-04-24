# @prakashgbid/site-testing

Site-level Playwright test utilities and shared fixtures.

## When to use
- Standardizing Playwright test setup across all sites
- Shared page helpers (goto, waitForLoad, getH1)
- Site-aware fixtures with `baseURL` and `siteName` context

## Status
🚧 **Stub** — implementation ships in Phase 3.

## API (planned)

```ts
import { createSiteTestContext, createPageHelper } from '@prakashgbid/site-testing';

const ctx = createSiteTestContext({ baseURL: 'http://localhost:3000', siteName: 'poker-zeno' });

test('homepage has H1', async ({ page }) => {
  const helper = createPageHelper(page, ctx);
  await helper.goto('/');
  expect(await helper.getH1()).toBe('Poker Zeno');
});
```
