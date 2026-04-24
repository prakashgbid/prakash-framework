export interface ThemeTokens {
  colors: Record<string, string>;
  fontSizes: Record<string, string>;
  fontWeights: Record<string, string | number>;
  spacing: Record<string, string>;
  borderRadius: Record<string, string>;
  shadows: Record<string, string>;
}

export interface Theme {
  name: string;
  tokens: ThemeTokens;
  darkTokens?: Partial<ThemeTokens>;
}

export function defineTheme(_theme: Theme): Theme {
  throw new Error('Not implemented — Phase 3 migration pending');
}

export function generateCSSVariables(_theme: Theme): string {
  throw new Error('Not implemented — Phase 3 migration pending');
}

export function mergeThemes(..._themes: Theme[]): Theme {
  throw new Error('Not implemented — Phase 3 migration pending');
}
