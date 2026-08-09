export type EventHandler<T = unknown> = (payload: T) => void | Promise<void>;

export interface EventBus {
  emit<T>(event: string, payload: T): void;
  on<T>(event: string, handler: EventHandler<T>): () => void;
  off<T>(event: string, handler: EventHandler<T>): void;
  once<T>(event: string, handler: EventHandler<T>): void;
}

export interface CreateEventBusOptions {
  onError?: (error: Error, event: string) => void;
}

export function createEventBus(_options?: CreateEventBusOptions): EventBus {
  throw new Error('Not implemented — Phase 2 migration pending');
}
