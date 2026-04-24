export interface SpanContext {
  traceId: string;
  spanId: string;
  traceFlags: number;
}

export interface Span {
  setAttribute(key: string, value: string | number | boolean): void;
  addEvent(name: string, attributes?: Record<string, string | number | boolean>): void;
  setStatus(code: 'ok' | 'error', message?: string): void;
  end(): void;
}

export interface Tracer {
  startSpan(name: string, parentContext?: SpanContext): Span;
  withSpan<T>(name: string, fn: (span: Span) => T | Promise<T>): Promise<T>;
}

export interface TracingOptions {
  serviceName: string;
  serviceVersion?: string;
  endpoint?: string;
}

export function createTracer(_options: TracingOptions): Tracer {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function getCurrentSpanContext(): SpanContext | undefined {
  throw new Error('Not implemented — Phase 2 migration pending');
}
