import { Application, Request } from 'express';
import passport from 'passport';
import { Strategy as JwtStrategy, StrategyOptionsWithoutRequest } from 'passport-jwt';
import { IJwtPayload } from '../types';
import { getUserByEmail, UserType } from '../services/userService';
import config from 'config'


 //Passport JWT middleware configuration

 const jwtConfig = config.get('cookie.authName') as string

 const cookieExtractor = (req: Request): string | null => {
    let token = null
    if(req && req.cookies) {
      token = req.cookies[jwtConfig]
    }
    return token
 }
 
 //JWT Strategy options configuration
const jwtOptions: StrategyOptionsWithoutRequest = {
  jwtFromRequest: cookieExtractor,
  // jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET as string,
};

//JWT login strategy - Verifies JWT payload and retrieves user from database

const jwtLogin = new JwtStrategy(
  jwtOptions,
  async (jwtPayload: IJwtPayload, done: (error: any, user?: UserType | false) => void): Promise<void> => {
    try {
      // Get user by email from JWT payload
      const user = await getUserByEmail(jwtPayload.email);
      
      // If user not found, authentication fails
      if (!user || !user.isActive) {
        return done(null, false);
      }
      
      done(null, user);
    } catch (err) {
      console.error('JWT Strategy Error:', err);
      done(err, false);
    }
  }
);

export default (app: Application): void => {
  app.use(passport.initialize());
  passport.use('jwt-cookie', jwtLogin);
};
