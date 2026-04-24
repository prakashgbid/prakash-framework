import { describe, it, expect } from 'vitest';
import { runA11yCheck, assertNoViolations } from '../index';

describe('@prakashgbid/accessibility (stub)', () => {
  it('exports runA11yCheck function', () => {
    expect(typeof runA11yCheck).toBe('function');
  });

  it('exports assertNoViolations function', () => {
    expect(typeof assertNoViolations).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => runA11yCheck(null)).toThrow('Not implemented');
  });
});
