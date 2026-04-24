# @prakashgbid/next-baseline

Opinionated Next.js 14+ App Router baseline with middleware and security headers.

## When to use
- Starting a new Next.js site in this ecosystem
- Adding consistent security headers (CSP, HSTS, Permissions-Policy)
- Configuring middleware routing with auth awareness

## Status
🚧 **Stub** — implementation ships in Phase 3.

## API (planned)

```ts
// next.config.ts
import { createSecurityHeaders } from '@prakashgbid/next-baseline';

export default {
  async headers() {
    return [{ source: '/(.*)', headers: Object.entries(createSecurityHeaders()) }];
  },
};
```
