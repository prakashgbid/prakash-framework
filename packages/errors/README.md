# @prakashgbid/errors

Typed application error hierarchy with serialization.

## When to use
- Any thrown error that crosses a service boundary
- API responses that need consistent error shapes
- Domain errors that carry machine-readable codes

## Status
✅ **Real implementation** — classes are fully functional in Phase 1.

## API

```ts
import { AppError, ValidationError, NotFoundError, isAppError, serializeError } from '@prakashgbid/errors';

// Throw typed errors
throw new ValidationError('Email is required', { field: 'email' });
throw new NotFoundError('User', userId);

// Type-guard in catch blocks
catch (err) {
  if (isAppError(err)) {
    res.status(err.statusCode).json(err.toJSON());
  }
}

// Safe serialization of any error
const payload = serializeError(unknownError);
```
