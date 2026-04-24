import { describe, it, expect } from 'vitest';
import { createAnalytics, createGA4Adapter, createPlausibleAdapter } from '../index';

describe('@prakashgbid/analytics (stub)', () => {
  it('exports createAnalytics function', () => {
    expect(typeof createAnalytics).toBe('function');
  });

  it('exports createGA4Adapter function', () => {
    expect(typeof createGA4Adapter).toBe('function');
  });

  it('exports createPlausibleAdapter function', () => {
    expect(typeof createPlausibleAdapter).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => createAnalytics({ adapters: [] })).toThrow('Not implemented');
    expect(() => createGA4Adapter('G-XXXXXX')).toThrow('Not implemented');
    expect(() => createPlausibleAdapter('example.com')).toThrow('Not implemented');
  });
});
