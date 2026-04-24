import { describe, it, expect } from 'vitest';
import { generateWranglerConfig, deployToPages } from '../index';

describe('@prakashgbid/cf-pages-deploy (stub)', () => {
  it('exports generateWranglerConfig function', () => {
    expect(typeof generateWranglerConfig).toBe('function');
  });

  it('exports deployToPages function', () => {
    expect(typeof deployToPages).toBe('function');
  });

  it('throws "Not implemented" until Phase 3 migrates it', () => {
    const config = {
      projectName: 'poker-zeno',
      productionBranch: 'main',
      buildCommand: 'pnpm build',
      buildOutputDirectory: '.next',
    };
    expect(() => generateWranglerConfig(config)).toThrow('Not implemented');
  });
});
