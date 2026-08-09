export type MetricType = 'counter' | 'gauge' | 'histogram' | 'summary';

export interface Counter {
  inc(labels?: Record<string, string>, value?: number): void;
  get(labels?: Record<string, string>): number;
}

export interface Gauge {
  set(value: number, labels?: Record<string, string>): void;
  inc(labels?: Record<string, string>, value?: number): void;
  dec(labels?: Record<string, string>, value?: number): void;
  get(labels?: Record<string, string>): number;
}

export interface Histogram {
  observe(value: number, labels?: Record<string, string>): void;
}

export interface MetricsRegistry {
  createCounter(name: string, help: string, labelNames?: string[]): Counter;
  createGauge(name: string, help: string, labelNames?: string[]): Gauge;
  createHistogram(name: string, help: string, buckets?: number[], labelNames?: string[]): Histogram;
  export(): string;
}

export function createMetricsRegistry(): MetricsRegistry {
  throw new Error('Not implemented — Phase 2 migration pending');
}
