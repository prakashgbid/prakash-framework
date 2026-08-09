export interface SiteIdentity {
  name: string;
  domain: string;
  description: string;
  logo?: string;
  favicon?: string;
}

export interface SiteFeatureFlags {
  analytics?: boolean;
  devInspector?: boolean;
  a11yOverlay?: boolean;
  maintenanceMode?: boolean;
}

export interface SiteConfig {
  identity: SiteIdentity;
  features?: SiteFeatureFlags;
  navigation?: Array<{ label: string; href: string; external?: boolean }>;
  social?: Record<string, string>;
}

export function defineSiteConfig(_config: SiteConfig): SiteConfig {
  throw new Error('Not implemented — Phase 3 migration pending');
}

export function validateSiteConfig(
  _config: unknown,
): { valid: boolean; errors: string[] } {
  throw new Error('Not implemented — Phase 3 migration pending');
}
