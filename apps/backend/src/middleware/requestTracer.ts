import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger';
declare global { namespace Express { export interface Request { id: string; logger: import('winston').Logger; } } }
export const requestTracer = (req: Request, res: Response, next: NextFunction) => {
  req.id = uuidv4();
  res.setHeader('X-Request-ID', req.id);
  req.logger = logger.child({ requestId: req.id });
  next();
};
