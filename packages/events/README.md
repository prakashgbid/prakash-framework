# @prakashgbid/events

Typed event bus for cross-package pub/sub.

## When to use
- Cross-package communication without tight coupling
- Async workflows triggered by domain events
- Decoupling producers from consumers

## Status
🚧 **Stub** — implementation ships in Phase 2.

## API (planned)

```ts
import { createEventBus } from '@prakashgbid/events';

const bus = createEventBus();
const unsubscribe = bus.on('user.created', (payload) => {
  console.log('New user:', payload);
});
bus.emit('user.created', { id: '123', email: 'user@example.com' });
unsubscribe();
```
