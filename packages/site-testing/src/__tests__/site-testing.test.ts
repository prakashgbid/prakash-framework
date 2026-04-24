import { describe, it, expect } from 'vitest';
import { createSiteTestContext, createPageHelper } from '../index';

describe('@prakashgbid/site-testing (stub)', () => {
  it('exports createSiteTestContext function', () => {
    expect(typeof createSiteTestContext).toBe('function');
  });

  it('exports createPageHelper function', () => {
    expect(typeof createPageHelper).toBe('function');
  });

  it('throws "Not implemented" until Phase 3 migrates it', () => {
    expect(() =>
      createSiteTestContext({ baseURL: 'http://localhost:3000', siteName: 'test' }),
    ).toThrow('Not implemented');
  });
});
