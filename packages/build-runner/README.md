# @prakashgbid/build-runner

Turbo-aware build orchestration and artifact management.

## When to use
- Orchestrating multi-step builds outside of Turbo's scope
- Managing build artifacts and cache directories
- Running parallel builds with dependency awareness

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { runBuild } from '@prakashgbid/build-runner';

const results = await runBuild({
  targets: [
    { name: 'api', command: 'pnpm build', outputs: ['dist/'] },
    { name: 'web', command: 'pnpm build', outputs: ['.next/'], dependsOn: ['api'] },
  ],
  parallel: true,
});
```
