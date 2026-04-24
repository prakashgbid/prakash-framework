export interface NextBaselineConfig {
  contentSecurityPolicy?: Record<string, string[]>;
  strictTransportSecurity?: boolean;
  permissionsPolicy?: Record<string, string[]>;
  corsOrigins?: string[];
}

export interface RouteConfig {
  path: string;
  auth?: 'public' | 'required' | 'optional';
  rateLimit?: { requests: number; windowMs: number };
}

export function createSecurityHeaders(
  _config?: NextBaselineConfig,
): Record<string, string> {
  throw new Error('Not implemented — Phase 3 migration pending');
}

export function createMiddlewareConfig(
  _routes: RouteConfig[],
): { matcher: string[] } {
  throw new Error('Not implemented — Phase 3 migration pending');
}
