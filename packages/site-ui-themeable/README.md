# @prakashgbid/site-ui-themeable

CSS custom-property based theming system for site-ui-primitives.

## When to use
- Defining per-site themes (poker-zeno dark theme, roulette light theme)
- Generating CSS custom property stylesheets at build time
- Dark mode support via `darkTokens` overrides

## Status
🚧 **Stub** — implementation ships in Phase 3.

## API (planned)

```ts
import { defineTheme, generateCSSVariables } from '@prakashgbid/site-ui-themeable';

const pokerTheme = defineTheme({
  name: 'poker-zeno',
  tokens: { colors: { primary: '#1a73e8' }, fontSizes: { md: '1rem' }, ... },
  darkTokens: { colors: { primary: '#4da6ff' } },
});

const css = generateCSSVariables(pokerTheme);
// :root { --color-primary: #1a73e8; ... }
```
