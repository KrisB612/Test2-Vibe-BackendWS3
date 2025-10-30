import { RequestHandler } from 'express';

export function asyncHandler(fn: RequestHandler): RequestHandler {
  return (req, res, next) => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
