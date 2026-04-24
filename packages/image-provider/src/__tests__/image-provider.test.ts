import { describe, it, expect } from 'vitest';
import { createImageProvider } from '../index';

describe('@prakashgbid/image-provider (stub)', () => {
  it('exports createImageProvider function', () => {
    expect(typeof createImageProvider).toBe('function');
  });

  it('throws "Not implemented" until Phase 2 migrates it', () => {
    expect(() => createImageProvider({ baseUrl: 'https://imagedelivery.net' })).toThrow(
      'Not implemented',
    );
  });
});
