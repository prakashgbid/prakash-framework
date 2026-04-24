import { describe, it, expect } from 'vitest';
import { defineFactory, createTestLogger, waitFor, createMockFn } from '../index';

describe('@prakashgbid/test-kit (stub)', () => {
  it('exports defineFactory function', () => {
    expect(typeof defineFactory).toBe('function');
  });

  it('exports createTestLogger function', () => {
    expect(typeof createTestLogger).toBe('function');
  });

  it('exports waitFor function', () => {
    expect(typeof waitFor).toBe('function');
  });

  it('exports createMockFn function', () => {
    expect(typeof createMockFn).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => defineFactory({ id: '1' })).toThrow('Not implemented');
    expect(() => createTestLogger()).toThrow('Not implemented');
    expect(() => createMockFn()).toThrow('Not implemented');
  });
});
