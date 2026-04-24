# @prakashgbid/logger

Structured, leveled logging with pluggable transports.

## When to use
- Any code that needs structured log output (JSON or console)
- When you need child loggers with inherited context
- When you need multiple log transports (stdout + remote)

## When NOT to use
- Don't use `console.log` directly — use this package instead
- Don't use `process.stdout.write` — route through a transport

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createLogger } from '@prakashgbid/logger';

const log = createLogger({ level: 'info' });
log.info('Server started', { port: 3000 });
const reqLog = log.child({ requestId: 'abc123' });
```
