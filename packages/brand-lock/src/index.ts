export interface ColorToken {
  name: string;
  value: string;
  variants?: Record<string, string>;
}

export interface TypographyToken {
  family: string;
  weights: number[];
  sizes: Record<string, string>;
}

export interface BrandTokens {
  colors: Record<string, ColorToken>;
  typography: Record<string, TypographyToken>;
  spacing: Record<string, string>;
  borderRadius: Record<string, string>;
}

export interface BrandConfig {
  name: string;
  tokens: BrandTokens;
  allowedColorOverrides?: string[];
}

export function defineBrand(_config: BrandConfig): BrandConfig {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function validateBrandUsage(
  _usedTokens: string[],
  _brand: BrandConfig,
): { valid: boolean; violations: string[] } {
  throw new Error('Not implemented — Phase 2 migration pending');
}
