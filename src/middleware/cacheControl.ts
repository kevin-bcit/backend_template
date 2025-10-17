import { Request, Response, NextFunction, RequestHandler } from 'express';

//This is a middleware that control Cache for browser
// Cache duration in seconds
// > 0: public cache with max-age
// = 0: no-cache (revalidate with server)
// < 0: no-store (don't cache at all)
export const setCache = (duration: number): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (duration > 0) {
        res.set('Cache-Control', `public, max-age=${duration}`);
      } else if (duration === 0) {
        res.set('Cache-Control', 'no-cache');
      } else {
        res.set('Cache-Control', 'no-store');
      }
    }
    next();
  };
};
