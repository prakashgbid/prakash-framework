export interface SiteTestContext {
  baseURL: string;
  siteName: string;
}

export interface PageHelper {
  goto(path: string): Promise<void>;
  waitForLoad(): Promise<void>;
  getTitle(): Promise<string>;
  getH1(): Promise<string>;
}

export function createSiteTestContext(_ctx: SiteTestContext): SiteTestContext {
  throw new Error('Not implemented — Phase 3 migration pending');
}

export function createPageHelper(_page: unknown, _ctx: SiteTestContext): PageHelper {
  throw new Error('Not implemented — Phase 3 migration pending');
}
