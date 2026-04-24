export type AnalyticsEvent = {
  name: string;
  properties?: Record<string, string | number | boolean>;
};

export interface PageView {
  path: string;
  title?: string;
  referrer?: string;
}

export interface AnalyticsAdapter {
  trackEvent(event: AnalyticsEvent): void;
  trackPageView(pageView: PageView): void;
  identify(userId: string, traits?: Record<string, unknown>): void;
}

export interface AnalyticsOptions {
  adapters: AnalyticsAdapter[];
  debug?: boolean;
  disabled?: boolean;
}

export function createAnalytics(_options: AnalyticsOptions): AnalyticsAdapter {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function createGA4Adapter(_measurementId: string): AnalyticsAdapter {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function createPlausibleAdapter(_domain: string): AnalyticsAdapter {
  throw new Error('Not implemented — Phase 2 migration pending');
}
