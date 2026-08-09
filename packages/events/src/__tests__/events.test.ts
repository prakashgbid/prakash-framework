import { describe, it, expect } from 'vitest';
import { createEventBus } from '../index';

describe('@prakashgbid/events (stub)', () => {
  it('exports createEventBus function', () => {
    expect(typeof createEventBus).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => createEventBus()).toThrow('Not implemented');
  });
});
