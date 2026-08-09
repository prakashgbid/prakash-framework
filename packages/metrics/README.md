# @prakashgbid/metrics

Prometheus-compatible metrics collection and export.

## When to use
- Tracking request rates, error rates, latencies
- Business metrics (conversion rates, active users)
- Exposing a `/metrics` endpoint for Prometheus scraping

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createMetricsRegistry } from '@prakashgbid/metrics';

const registry = createMetricsRegistry();
const httpRequests = registry.createCounter('http_requests_total', 'Total HTTP requests', ['method', 'status']);
httpRequests.inc({ method: 'GET', status: '200' });
```
