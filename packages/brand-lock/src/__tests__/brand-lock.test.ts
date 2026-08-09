import { describe, it, expect } from 'vitest';
import { defineBrand, validateBrandUsage } from '../index';

describe('@prakashgbid/brand-lock (stub)', () => {
  it('exports defineBrand function', () => {
    expect(typeof defineBrand).toBe('function');
  });

  it('exports validateBrandUsage function', () => {
    expect(typeof validateBrandUsage).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() =>
      defineBrand({
        name: 'test',
        tokens: { colors: {}, typography: {}, spacing: {}, borderRadius: {} },
      }),
    ).toThrow('Not implemented');
  });
});
