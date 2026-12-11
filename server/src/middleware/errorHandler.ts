import type { ErrorRequestHandler } from 'express';
import { HttpError } from '../errors.ts';

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: { code: err.code, message: err.message } });
    return;
  }
  if (err.type === 'entity.parse.failed') {
    res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'Invalid JSON' } });
    return;
  }
  if (err.code === 11000) {
    res.status(409).json({ error: { code: 'CONFLICT', message: 'Already exists' } });
    return;
  }
  console.error(err);
  res.status(500).json({ error: { code: 'SERVER_ERROR', message: 'Something went wrong' } });
};
