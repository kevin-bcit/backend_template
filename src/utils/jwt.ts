import jwt, { SignOptions } from 'jsonwebtoken';
import { AppConfig, IJwtPayload } from '../types';
import config from 'config' 

//Utility of signing a JWT token for user login
export const signToken = (payload: IJwtPayload) => {
    const jwtConfig = config.get('jwt') as unknown as AppConfig

    const token: string = jwt.sign(
        payload,
        process.env.JWT_SECRET as string,
        jwtConfig as SignOptions
    );
    
    return token
}