import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { config } from '../config';
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  const logger = req.logger || console;
  let statusCode = 500;
  let message = 'Internal server error';
  let errors: any[] = [];
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    if (err.errors) errors = err.errors;
  }
  logger.error({ message: err.message, stack: err.stack, requestId: req.id });
  res.status(statusCode).json({
    status: 'error',
    message,
    ...(errors.length > 0 && { errors }),
    ...(config.nodeEnv === 'development' && { stack: err.stack }),
    requestId: req.id,
  });
};
