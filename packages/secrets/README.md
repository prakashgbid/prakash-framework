# @prakashgbid/secrets

Vault-backed secret resolution with caching and audit.

## When to use
- Fetching secrets from HashiCorp Vault at runtime
- Development fallback via environment variables
- TTL-based secret caching to reduce Vault load

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createVaultSecretStore } from '@prakashgbid/secrets';

const store = createVaultSecretStore({
  address: process.env.VAULT_ADDR,
  roleId: process.env.VAULT_ROLE_ID,
  secretId: process.env.VAULT_SECRET_ID,
});

const dbPassword = await store.get('database/password', { ttlMs: 60_000 });
```
