import { describe, it, expect } from 'vitest';
import { runBehaviorSuite, checkLayoutContract, checkURLContract } from '../index';

describe('@prakashgbid/behavior-testing (stub)', () => {
  it('exports runBehaviorSuite function', () => {
    expect(typeof runBehaviorSuite).toBe('function');
  });

  it('exports checkLayoutContract function', () => {
    expect(typeof checkLayoutContract).toBe('function');
  });

  it('exports checkURLContract function', () => {
    expect(typeof checkURLContract).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() =>
      runBehaviorSuite({ baseURL: 'http://localhost', contracts: [] }),
    ).toThrow('Not implemented');
  });
});
