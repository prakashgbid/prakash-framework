export interface ErrorMetadata {
  code: string;
  statusCode?: number;
  context?: Record<string, unknown>;
  retryable?: boolean;
}

export class AppError extends Error {
  readonly code: string;
  readonly statusCode: number;
  readonly context: Record<string, unknown>;
  readonly retryable: boolean;

  constructor(message: string, metadata: ErrorMetadata) {
    super(message);
    this.name = 'AppError';
    this.code = metadata.code;
    this.statusCode = metadata.statusCode ?? 500;
    this.context = metadata.context ?? {};
    this.retryable = metadata.retryable ?? false;
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      statusCode: this.statusCode,
      context: this.context,
      retryable: this.retryable,
    };
  }
}

export class ValidationError extends AppError {
  constructor(message: string, context?: Record<string, unknown>) {
    const meta: ErrorMetadata = { code: 'VALIDATION_ERROR', statusCode: 400 };
    if (context !== undefined) meta.context = context;
    super(message, meta);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id?: string) {
    const ctx: Record<string, unknown> = { resource };
    if (id !== undefined) ctx['id'] = id;
    super(`${resource}${id !== undefined ? ` '${id}'` : ''} not found`, {
      code: 'NOT_FOUND',
      statusCode: 404,
      context: ctx,
    });
    this.name = 'NotFoundError';
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, { code: 'UNAUTHORIZED', statusCode: 401 });
    this.name = 'UnauthorizedError';
  }
}

export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}

export function serializeError(error: unknown): Record<string, unknown> {
  if (isAppError(error)) return error.toJSON();
  if (error instanceof Error) return { name: error.name, message: error.message };
  return { message: String(error) };
}
