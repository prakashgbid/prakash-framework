import { describe, it, expect } from 'vitest';
import { defineSiteConfig, validateSiteConfig } from '../index';

describe('@prakashgbid/site-config (stub)', () => {
  it('exports defineSiteConfig function', () => {
    expect(typeof defineSiteConfig).toBe('function');
  });

  it('exports validateSiteConfig function', () => {
    expect(typeof validateSiteConfig).toBe('function');
  });

  it('throws "Not implemented" until Phase 3 migrates it', () => {
    expect(() =>
      defineSiteConfig({
        identity: { name: 'test', domain: 'test.com', description: 'Test site' },
      }),
    ).toThrow('Not implemented');
  });
});
