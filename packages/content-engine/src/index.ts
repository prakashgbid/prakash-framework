export interface ContentItem<T = Record<string, unknown>> {
  id: string;
  slug: string;
  type: string;
  data: T;
  publishedAt?: string;
  updatedAt?: string;
}

export interface ContentQuery {
  type?: string;
  slug?: string;
  limit?: number;
  offset?: number;
  tags?: string[];
}

export interface ContentAdapter {
  fetch(query: ContentQuery): Promise<ContentItem[]>;
  fetchById(id: string): Promise<ContentItem | null>;
  fetchBySlug(type: string, slug: string): Promise<ContentItem | null>;
}

export interface ContentEngineOptions {
  adapter: ContentAdapter;
  cacheTtlMs?: number;
}

export function createContentEngine(_options: ContentEngineOptions): ContentAdapter {
  throw new Error('Not implemented — Phase 2 migration pending');
}
