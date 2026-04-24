import { describe, it, expect } from 'vitest';
import { createDevInspector } from '../index';

describe('@prakashgbid/dev-inspector (stub)', () => {
  it('exports createDevInspector function', () => {
    expect(typeof createDevInspector).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => createDevInspector()).toThrow('Not implemented');
  });
});
