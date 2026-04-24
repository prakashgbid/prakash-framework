import { describe, it, expect } from 'vitest';
import { buildSeoMeta, buildJsonLd, generateSitemap } from '../index';

describe('@prakashgbid/seo-kit (stub)', () => {
  it('exports buildSeoMeta function', () => {
    expect(typeof buildSeoMeta).toBe('function');
  });

  it('exports buildJsonLd function', () => {
    expect(typeof buildJsonLd).toBe('function');
  });

  it('exports generateSitemap function', () => {
    expect(typeof generateSitemap).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() =>
      buildSeoMeta({ title: 'Test', description: 'Test description' }),
    ).toThrow('Not implemented');
  });
});
