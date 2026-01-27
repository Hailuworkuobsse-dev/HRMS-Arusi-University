import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { requestTracer } from './middleware/requestTracer';
import { errorHandler } from './middleware/errorHandler';
import { NotFoundError } from './errors/AppError';
import authRoutes from './routes/v1/auth.routes';
import attendanceRoutes from './routes/v1/attendance.routes';

const createApp = () => {
  const app = express();
  app.use(requestTracer);
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '10mb' }));
  app.use(compression());

  // API Routes
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/attendance', attendanceRoutes);

  app.get('/health', (req, res) => res.status(200).json({ status: 'OK' }));
  app.use((req, res, next) => next(new NotFoundError()));
  app.use(errorHandler);
  return app;
};
export default createApp;
