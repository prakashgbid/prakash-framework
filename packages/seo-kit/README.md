# @prakashgbid/seo-kit

SEO meta, structured data, and sitemap generation.

## When to use
- Generating consistent Open Graph / Twitter Card meta tags
- Building JSON-LD structured data (Article, Product, Organization)
- Generating XML sitemaps for Next.js apps

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { buildSeoMeta, buildJsonLd, generateSitemap } from '@prakashgbid/seo-kit';

const meta = buildSeoMeta({ title: 'Poker Zeno', description: 'Learn poker.', canonical: 'https://poker-zeno.com' });
const sitemap = generateSitemap([{ url: 'https://poker-zeno.com', priority: 1.0 }]);
```
