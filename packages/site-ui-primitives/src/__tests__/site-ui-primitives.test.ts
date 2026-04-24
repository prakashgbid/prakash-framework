import { describe, it, expect } from 'vitest';
import { Button, Input, Stack, Text } from '../index';

describe('@prakashgbid/site-ui-primitives (stub)', () => {
  it('exports Button component stub', () => {
    expect(typeof Button).toBe('function');
  });

  it('exports Input component stub', () => {
    expect(typeof Input).toBe('function');
  });

  it('exports Stack component stub', () => {
    expect(typeof Stack).toBe('function');
  });

  it('exports Text component stub', () => {
    expect(typeof Text).toBe('function');
  });

  it('throws "Not implemented" until Phase 3 migrates it', () => {
    expect(() => Button({})).toThrow('Not implemented');
    expect(() => Input({})).toThrow('Not implemented');
    expect(() => Stack({})).toThrow('Not implemented');
    expect(() => Text({})).toThrow('Not implemented');
  });
});
