# @prakashgbid/config

Environment-aware config loading with schema validation.

## When to use
- Loading environment variables with type safety
- Validating required config at startup (fail-fast)
- Sharing config schema across packages

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { loadConfig } from '@prakashgbid/config';

const config = loadConfig({
  schema: {
    PORT: { type: 'number', default: 3000 },
    DATABASE_URL: { type: 'string', required: true, secret: true },
    DEBUG: { type: 'boolean', default: false },
  },
  prefix: 'APP_',
});

console.log(config.PORT); // number
```
