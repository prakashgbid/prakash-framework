# @prakashgbid/site-ui-primitives

Unstyled, accessible React primitive components.

## When to use
- Building site UIs that need accessible, unstyled building blocks
- Combining with `site-ui-themeable` for styled variants
- Creating design system components on top of solid primitives

## Status
🚧 **Stub** — implementation ships in Phase 3.

## API (planned)

```tsx
import { Button, Input, Stack, Text } from '@prakashgbid/site-ui-primitives';

<Stack direction="column" gap={4}>
  <Text size="xl" weight="bold">Sign in</Text>
  <Input type="email" placeholder="you@example.com" />
  <Button variant="solid">Continue</Button>
</Stack>
```
