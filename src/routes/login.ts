import { Router, Request, Response } from 'express';
import { LoginResponse, IJwtPayload } from '../types';
import { getUserByEmail } from '../services/userService';
import { validateLoginUser } from '../services/validationService';
import { comparePassword } from '../services/passwordService';
import { asyncMiddleware } from '../middleware/async';
import { signToken } from '../utils/jwt';
import config from 'config'

const router: Router = Router();

router.post('/', asyncMiddleware(async (req: Request, res: Response): Promise<void> => {
  
  // Validate input 
  if (!validateLoginUser(req.body)) throw new Error('400');

  const { email, password } = req.body;
  
  // Find user by email
  const user = await getUserByEmail(email);
  
  // Check active
  if (!user || !user.isActive) throw new Error('401');
  
  // Verify password
  const isPasswordValid = await comparePassword(password, user.password);
  
  if (!isPasswordValid) throw new Error('401');

  // Create JWT payload
  const payload: IJwtPayload = {
    id: user.id,
    email: user.email,
    username: user.username,
  };

  // Sign JWT token
  const token = signToken(payload)

  // Return success response
  const response: LoginResponse = {
    // token: `Bearer ${token}`,
    message: 'Login successful, token set in cookie',
    user: user.username,
    success: true,
  };

  // Set the JWT in HttpOnly for frontend security
  res.cookie(config.get("cookie.authName"), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    //sameSite: 'Lax',
    maxAge: 3600000
  })


  res.json(response);
}));

export default router;
