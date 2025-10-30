import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  // Zod validation errors
  if (err instanceof ZodError) {
    const errors = err.errors.map((e) => ({ path: e.path.join('.'), message: e.message }));
    return res.status(400).json({ error: 'Validation error', details: errors });
  }

  // Prisma not found error fallback (P2025) or other known shape
  if (err?.code === 'P2025') {
    return res.status(404).json({ error: 'Record not found' });
  }

  // Custom HTTP error shapes
  if (err?.status && err?.message) {
    return res.status(err.status).json({ error: err.message });
  }

  console.error('Unhandled error', err);
  return res.status(500).json({ error: 'Internal Server Error' });
}

export default errorHandler;
