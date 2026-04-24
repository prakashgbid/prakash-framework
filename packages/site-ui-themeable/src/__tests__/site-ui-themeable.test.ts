import { describe, it, expect } from 'vitest';
import { defineTheme, generateCSSVariables, mergeThemes } from '../index';

describe('@prakashgbid/site-ui-themeable (stub)', () => {
  it('exports defineTheme function', () => {
    expect(typeof defineTheme).toBe('function');
  });

  it('exports generateCSSVariables function', () => {
    expect(typeof generateCSSVariables).toBe('function');
  });

  it('exports mergeThemes function', () => {
    expect(typeof mergeThemes).toBe('function');
  });

  it('throws "Not implemented" until Phase 3 migrates it', () => {
    const theme = {
      name: 'test',
      tokens: { colors: {}, fontSizes: {}, fontWeights: {}, spacing: {}, borderRadius: {}, shadows: {} },
    };
    expect(() => defineTheme(theme)).toThrow('Not implemented');
  });
});
