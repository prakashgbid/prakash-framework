import { describe, it, expect } from 'vitest';
import { createVaultSecretStore, createEnvSecretStore } from '../index';

describe('@prakashgbid/secrets (stub)', () => {
  it('exports createVaultSecretStore function', () => {
    expect(typeof createVaultSecretStore).toBe('function');
  });

  it('exports createEnvSecretStore function', () => {
    expect(typeof createEnvSecretStore).toBe('function');
  });

  it('throws "Not implemented" for vault store', () => {
    expect(() => createVaultSecretStore({ address: 'http://localhost:8200' })).toThrow(
      'Not implemented',
    );
  });

  it('throws "Not implemented" for env store', () => {
    expect(() => createEnvSecretStore()).toThrow('Not implemented');
  });
});
