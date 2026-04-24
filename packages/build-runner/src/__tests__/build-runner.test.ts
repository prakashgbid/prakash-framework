import { describe, it, expect } from 'vitest';
import { runBuild } from '../index';

describe('@prakashgbid/build-runner (stub)', () => {
  it('exports runBuild function', () => {
    expect(typeof runBuild).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => runBuild({ targets: [] })).toThrow('Not implemented');
  });
});
