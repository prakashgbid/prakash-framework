# @prakashgbid/tracing

OpenTelemetry tracing setup and span helpers.

## When to use
- Distributed tracing across services
- Performance profiling of critical code paths
- Correlating logs with traces

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createTracer } from '@prakashgbid/tracing';

const tracer = createTracer({ serviceName: 'api', serviceVersion: '1.0.0' });
const result = await tracer.withSpan('fetchUser', async (span) => {
  span.setAttribute('user.id', userId);
  return await db.users.findById(userId);
});
```
