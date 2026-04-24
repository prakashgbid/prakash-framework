# @prakashgbid/test-kit

Shared test utilities, fixtures, and factory helpers.

## When to use
- Creating typed test data factories with overrides
- In-memory logger for asserting log output in tests
- Polling utilities for async test assertions

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { defineFactory, createTestLogger, waitFor } from '@prakashgbid/test-kit';

const userFactory = defineFactory({
  id: () => crypto.randomUUID(),
  email: 'test@example.com',
  name: 'Test User',
});

const user = userFactory.build({ name: 'Alice' });
const users = userFactory.buildList(5);

const logger = createTestLogger();
logger.info('hello', { key: 'value' });
expect(logger.logs).toHaveLength(1);
```
