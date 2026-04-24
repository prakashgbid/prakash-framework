import { describe, it, expect } from 'vitest';
import { createBaseConfig, createTierBoundaryConfig } from '../index';

describe('@prakashgbid/eslint-config (stub)', () => {
  it('exports createBaseConfig function', () => {
    expect(typeof createBaseConfig).toBe('function');
  });

  it('exports createTierBoundaryConfig function', () => {
    expect(typeof createTierBoundaryConfig).toBe('function');
  });

  it('throws "Not implemented" until Phase 8 migrates it', () => {
    expect(() => createBaseConfig()).toThrow('Not implemented');
    expect(() => createTierBoundaryConfig(1)).toThrow('Not implemented');
  });
});
