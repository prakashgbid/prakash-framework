export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}

export interface Logger {
  debug(message: string, context?: Record<string, unknown>): void;
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, context?: Record<string, unknown>): void;
  fatal(message: string, context?: Record<string, unknown>): void;
  child(context: Record<string, unknown>): Logger;
}

export interface LogTransport {
  write(entry: LogEntry): void;
}

export interface CreateLoggerOptions {
  level?: LogLevel;
  transports?: LogTransport[];
  defaultContext?: Record<string, unknown>;
}

export function createLogger(_options?: CreateLoggerOptions): Logger {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function createConsoleTransport(): LogTransport {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function createJsonTransport(): LogTransport {
  throw new Error('Not implemented — Phase 2 migration pending');
}
