import type { RequestHandler } from 'express';
import { z } from 'zod';
import { HttpError } from '../errors.ts';

type Schema = {
  body?: z.ZodType;
  query?: z.ZodType;
  params?: z.ZodType;
};

export const validate = (schema: Schema): RequestHandler => {
  return (req, res, next) => {
    const parts = ['body', 'query', 'params'] as const;
    for (const part of parts) {
      const partSchema = schema[part];
      if (!partSchema) continue;
      const result = partSchema.safeParse(req[part]);
      if (!result.success) {
        const issue = result.error.issues[0];
        const field = issue.path.join('.');
        const message = field ? `${field}: ${issue.message}` : issue.message;
        throw new HttpError(400, 'VALIDATION_ERROR', message);
      }
      if (part === 'query') {
        Object.defineProperty(req, 'query', { value: result.data });
      } else {
        req[part] = result.data;
      }
    }
    next();
  };
};
