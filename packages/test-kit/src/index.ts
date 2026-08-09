export interface Factory<T> {
  build(overrides?: Partial<T>): T;
  buildList(count: number, overrides?: Partial<T>): T[];
}

export type FactoryDef<T> = {
  [K in keyof T]: T[K] | (() => T[K]);
};

export function defineFactory<T>(_definition: FactoryDef<T>): Factory<T> {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function createTestLogger(): {
  logs: Array<{ level: string; message: string; context?: Record<string, unknown> }>;
  debug(message: string, context?: Record<string, unknown>): void;
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, context?: Record<string, unknown>): void;
  fatal(message: string, context?: Record<string, unknown>): void;
  child(context: Record<string, unknown>): ReturnType<typeof createTestLogger>;
} {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function waitFor(
  _condition: () => boolean | Promise<boolean>,
  _options?: { timeout?: number; interval?: number },
): Promise<void> {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function createMockFn<T extends (...args: never[]) => unknown>(): T & {
  calls: Parameters<T>[];
  reset(): void;
} {
  throw new Error('Not implemented — Phase 2 migration pending');
}
