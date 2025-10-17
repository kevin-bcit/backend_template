import { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import { AuthRequest } from '../types';
import config from 'config'

//This is a middleware that handle authorization methods:
//- requireAuth
export const requireAuth = (req: Request, res: Response, next: NextFunction): void => {
  passport.authenticate('jwt-cookie',{ session: false }, (err: Error | null, user: any, _info: any): void => {
      if (err) {
        return next(err);
      }
      console.log(req.cookies)
      if (!user) {
        res.clearCookie(config.get('cookie.authName'))
        throw new Error('401');
      }
      (req as AuthRequest).user = user;
      next();
    }
  )(req, res, next);
};
