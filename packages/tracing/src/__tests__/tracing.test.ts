import { describe, it, expect } from 'vitest';
import { createTracer } from '../index';

describe('@prakashgbid/tracing (stub)', () => {
  it('exports createTracer function', () => {
    expect(typeof createTracer).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => createTracer({ serviceName: 'test' })).toThrow('Not implemented');
  });
});
