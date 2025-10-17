import { Request } from 'express';
import { JwtPayload } from 'jsonwebtoken';
import { UserType } from '../services/userService';

/**
 * JWT Payload interface extending the standard JWT payload
 * Contains user information stored in the JWT token
 * NOTE: Never include sensitive data like passwords in JWT payload
 */
export interface IJwtPayload extends JwtPayload {
  id: number;
  email: string;
  username: string;
}

export type LoginPayload = Pick<UserType, "username" | "email">

/**
 * Extended Express Request with authenticated user
 */
export interface AuthRequest extends Request {
  user?: UserType;
}

/**
 * Login response interface
 */
export interface LoginResponse {
  message: string;
  user: string;
  success?: boolean;
}

/**
 * Error response interface
 */
export interface ErrorResponse {
  error: string;
}

/**
 * Application configuration interface
 */
export interface AppConfig {
  basePath: string;
  logging: {
    folder: string;
    combinedLogs: string;
    exceptionHandlers: string;
  };
  cors: {
    origin: string;
    methods?: string;
    credentials?: boolean,
    optionsSuccessStatus?: number
  };
  jwt: {
    expiresIn: string;
    cookieName: string;
  };
  cookie: {
      authName: string;
  }
}
