# @prakashgbid/cf-pages-deploy

Cloudflare Pages deployment helpers and config generators.

## When to use
- Generating `wrangler.toml` from a typed config object
- Deploying to Cloudflare Pages via the API (CI/CD integration)
- Standardizing deploy configs across multiple sites

## Status
🚧 **Stub** — implementation ships in Phase 3.

## API (planned)

```ts
import { generateWranglerConfig, deployToPages } from '@prakashgbid/cf-pages-deploy';

const toml = generateWranglerConfig({
  projectName: 'poker-zeno',
  productionBranch: 'main',
  buildCommand: 'pnpm build',
  buildOutputDirectory: '.next',
});

const result = await deployToPages(config, process.env.CF_API_TOKEN);
console.log(result.url); // https://poker-zeno.pages.dev
```
