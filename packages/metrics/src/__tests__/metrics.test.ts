import { describe, it, expect } from 'vitest';
import { createMetricsRegistry } from '../index';

describe('@prakashgbid/metrics (stub)', () => {
  it('exports createMetricsRegistry function', () => {
    expect(typeof createMetricsRegistry).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => createMetricsRegistry()).toThrow('Not implemented');
  });
});
