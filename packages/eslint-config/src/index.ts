export type ESLintFlatConfig = {
  files?: string[];
  ignores?: string[];
  rules?: Record<string, unknown>;
  plugins?: Record<string, unknown>;
};

export function createBaseConfig(): ESLintFlatConfig[] {
  throw new Error('Not implemented — Phase 8 migration pending');
}

export function createTierBoundaryConfig(_tier: 1 | 2 | 3 | 4 | 5): ESLintFlatConfig[] {
  throw new Error('Not implemented — Phase 8 migration pending');
}
