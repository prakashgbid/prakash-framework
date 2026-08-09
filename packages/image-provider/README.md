# @prakashgbid/image-provider

Cloudflare Images / local provider abstraction.

## When to use
- Serving images through Cloudflare Images CDN
- Generating responsive `srcset` attributes
- Development fallback to local file paths

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createImageProvider } from '@prakashgbid/image-provider';

const images = createImageProvider({
  baseUrl: 'https://imagedelivery.net',
  accountHash: 'abc123',
  defaultFormat: 'webp',
});

const url = images.url('photo-id', { width: 800, quality: 85 });
const srcset = images.srcSet('photo-id', [400, 800, 1200]);
```
