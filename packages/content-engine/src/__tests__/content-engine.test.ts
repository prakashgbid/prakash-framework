import { describe, it, expect } from 'vitest';
import { createContentEngine } from '../index';

describe('@prakashgbid/content-engine (stub)', () => {
  it('exports createContentEngine function', () => {
    expect(typeof createContentEngine).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    const mockAdapter = {
      fetch: async () => [],
      fetchById: async () => null,
      fetchBySlug: async () => null,
    };
    expect(() => createContentEngine({ adapter: mockAdapter })).toThrow('Not implemented');
  });
});
