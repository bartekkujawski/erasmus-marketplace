import express from 'express';
import type { Express } from 'express';
import { config } from './config.ts';
import { HttpError } from './errors.ts';
import { errorHandler } from './middleware/errorHandler.ts';
import { authRouter } from './routes/auth.ts';

export const createApp = (): Express => {
  const app = express();

  app.use(express.json());
  app.use('/uploads', express.static(config.uploadDir));

  app.use('/api/auth', authRouter);

  app.use('/api', (req, res) => {
    throw new HttpError(404, 'NOT_FOUND', 'Not found');
  });

  app.use(errorHandler);

  return app;
};
