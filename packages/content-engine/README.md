# @prakashgbid/content-engine

Content fetching, caching, and rendering pipeline.

## When to use
- Fetching structured content from any CMS (Contentful, Sanity, MDX files)
- Caching content at the edge with TTL invalidation
- Abstracting the data source from the rendering layer

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createContentEngine } from '@prakashgbid/content-engine';

const engine = createContentEngine({ adapter: mdxAdapter, cacheTtlMs: 60_000 });
const posts = await engine.fetch({ type: 'post', limit: 10 });
const post = await engine.fetchBySlug('post', 'my-first-post');
```
