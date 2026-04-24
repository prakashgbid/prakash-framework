# @prakashgbid/analytics

Privacy-first analytics adapter (GA4, Plausible, custom).

## When to use
- Tracking events and page views across sites with a unified API
- Swapping analytics providers without changing call sites
- Respecting user consent by disabling tracking in one place

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createAnalytics, createPlausibleAdapter } from '@prakashgbid/analytics';

const analytics = createAnalytics({
  adapters: [createPlausibleAdapter('poker-zeno.com')],
  debug: process.env.NODE_ENV === 'development',
});

analytics.trackPageView({ path: '/strategy', title: 'Strategy Guide' });
analytics.trackEvent({ name: 'hand_replayed', properties: { hand_id: '123' } });
```
