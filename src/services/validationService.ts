import { z } from 'zod'
import { LoginPayload } from '../types';
import Logger from '../startup/logging'


export const validateLoginUser = (payload: LoginPayload): boolean => {
  // Validation setup logic goes here
    console.log(payload)
    const UserSchema = z.object({
    email: z.email(),
    password: z.string().min(8).max(50)
    })

    const result = UserSchema.safeParse(payload)
    if(!result.success){
      Logger.error(z.flattenError(result.error).fieldErrors)
      return false
    }
    return true
    
};
