import { describe, it, expect } from 'vitest';
import { AppError, ValidationError, NotFoundError, isAppError, serializeError } from '../index';

describe('@prakashgbid/errors', () => {
  it('AppError has correct properties', () => {
    const err = new AppError('Something failed', { code: 'TEST_ERROR', statusCode: 503 });
    expect(err.code).toBe('TEST_ERROR');
    expect(err.statusCode).toBe(503);
    expect(err.retryable).toBe(false);
  });

  it('ValidationError has statusCode 400', () => {
    const err = new ValidationError('Bad input');
    expect(err.statusCode).toBe(400);
    expect(err.code).toBe('VALIDATION_ERROR');
  });

  it('NotFoundError formats message', () => {
    const err = new NotFoundError('User', 'abc123');
    expect(err.message).toBe("User 'abc123' not found");
    expect(err.statusCode).toBe(404);
  });

  it('isAppError type guard works', () => {
    expect(isAppError(new AppError('x', { code: 'X' }))).toBe(true);
    expect(isAppError(new Error('x'))).toBe(false);
    expect(isAppError('string')).toBe(false);
  });

  it('serializeError works for AppError and plain Error', () => {
    const appErr = new AppError('x', { code: 'X' });
    const plain = new Error('plain');
    expect(serializeError(appErr)).toMatchObject({ code: 'X', statusCode: 500 });
    expect(serializeError(plain)).toMatchObject({ name: 'Error', message: 'plain' });
  });
});
