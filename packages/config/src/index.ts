export interface ConfigSchema {
  [key: string]: {
    type: 'string' | 'number' | 'boolean';
    required?: boolean;
    default?: string | number | boolean;
    secret?: boolean;
  };
}

export type InferConfig<S extends ConfigSchema> = {
  [K in keyof S]: S[K]['type'] extends 'string'
    ? string
    : S[K]['type'] extends 'number'
      ? number
      : boolean;
};

export interface ConfigOptions<S extends ConfigSchema> {
  schema: S;
  prefix?: string;
  env?: Record<string, string | undefined>;
}

export function loadConfig<S extends ConfigSchema>(_options: ConfigOptions<S>): InferConfig<S> {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function validateConfig<S extends ConfigSchema>(
  _schema: S,
  _values: Record<string, unknown>,
): InferConfig<S> {
  throw new Error('Not implemented — Phase 2 migration pending');
}
