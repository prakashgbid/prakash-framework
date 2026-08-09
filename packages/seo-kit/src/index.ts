export interface SeoMeta {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noIndex?: boolean;
}

export interface StructuredData {
  '@context': string;
  '@type': string;
  [key: string]: unknown;
}

export interface SitemapEntry {
  url: string;
  lastModified?: string;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export function buildSeoMeta(_meta: SeoMeta): Record<string, string> {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function buildJsonLd(_data: StructuredData): string {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function generateSitemap(_entries: SitemapEntry[]): string {
  throw new Error('Not implemented — Phase 2 migration pending');
}
