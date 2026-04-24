# @prakashgbid/dev-inspector

Development overlay: grid, a11y hints, analytics debug panel.

## When to use
- Visualizing layout grid during development
- Seeing a11y warnings overlaid on the page
- Debugging analytics events without opening DevTools

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createDevInspector } from '@prakashgbid/dev-inspector';

if (process.env.NODE_ENV === 'development') {
  const inspector = createDevInspector({ position: 'bottom-right', hotkey: 'ctrl+shift+i' });
  inspector.mount(document.body);
}
```
