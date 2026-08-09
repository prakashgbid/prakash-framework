import { describe, it, expect } from 'vitest';
import { createLogger } from '../index';

describe('@prakashgbid/logger (stub)', () => {
  it('exports createLogger function', () => {
    expect(typeof createLogger).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => createLogger()).toThrow('Not implemented');
  });
});
