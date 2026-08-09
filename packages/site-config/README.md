# @prakashgbid/site-config

Typed site configuration schema and validation.

## When to use
- Centralizing site identity, nav, and feature flags in one typed object
- Validating site config at build time (fail-fast on misconfiguration)
- Sharing site metadata between Next.js pages and API routes

## Status
🚧 **Stub** — implementation ships in Phase 3.

## API (planned)

```ts
import { defineSiteConfig } from '@prakashgbid/site-config';

export const config = defineSiteConfig({
  identity: { name: 'Poker Zeno', domain: 'poker-zeno.com', description: 'Learn poker.' },
  features: { analytics: true, devInspector: process.env.NODE_ENV === 'development' },
  navigation: [{ label: 'Strategy', href: '/strategy' }, { label: 'Tools', href: '/tools' }],
});
```
