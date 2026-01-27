export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;
  errors?: any[];
  constructor(message: string, statusCode: number, options?: { errors?: any[] }) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    this.errors = options?.errors;
    Error.captureStackTrace(this, this.constructor);
  }
}
export class NotFoundError extends AppError { constructor(resource: string = 'Resource') { super(`${resource} not found`, 404); } }
export class ValidationError extends AppError { constructor(errors: any[]) { super('Validation failed', 400, { errors }); } }
export class UnauthorizedError extends AppError { constructor(message: string = 'Unauthorized access') { super(message, 401); } }
