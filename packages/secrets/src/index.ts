export interface SecretOptions {
  ttlMs?: number;
  required?: boolean;
}

export interface SecretStore {
  get(key: string, options?: SecretOptions): Promise<string>;
  getMany(keys: string[], options?: SecretOptions): Promise<Record<string, string>>;
  invalidate(key: string): void;
  invalidateAll(): void;
}

export interface VaultConfig {
  address: string;
  token?: string;
  roleId?: string;
  secretId?: string;
  mountPath?: string;
}

export function createVaultSecretStore(_config: VaultConfig): SecretStore {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function createEnvSecretStore(_prefix?: string): SecretStore {
  throw new Error('Not implemented — Phase 2 migration pending');
}
