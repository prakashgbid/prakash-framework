# @prakashgbid/accessibility

WCAG 2.2 AA axe-core integration and reporting.

## When to use
- Automated a11y checks in CI pipelines
- Page-level accessibility reports in Playwright tests
- Asserting no critical/serious violations before deploy

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { runA11yCheck, assertNoViolations } from '@prakashgbid/accessibility';

const result = await runA11yCheck(page, { level: 'AA' });
assertNoViolations(result, 'serious'); // fails if any serious+ violations
```
