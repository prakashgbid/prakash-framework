import { describe, it, expect } from 'vitest';
import { loadConfig } from '../index';

describe('@prakashgbid/config (stub)', () => {
  it('exports loadConfig function', () => {
    expect(typeof loadConfig).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => loadConfig({ schema: { PORT: { type: 'number' } } })).toThrow('Not implemented');
  });
});
