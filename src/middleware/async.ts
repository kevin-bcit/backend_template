import { Request, Response, NextFunction, RequestHandler } from 'express';
import logger from '../startup/logging';

//This is a middleware that decouple all the async try/catch block. Using in:
// - all routes
export const asyncMiddleware = (
  handler: (req: Request, res: Response, next: NextFunction) => Promise<any>
): RequestHandler => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    logger.info(`A request of ${req.method} ${req.originalUrl} at ${new Date().toISOString()}`);

    try {
      await handler(req, res, next);
    }catch (err) {
      next(err);
    }
  };
};
