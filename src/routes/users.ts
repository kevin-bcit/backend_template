import { Router, Request, Response, NextFunction } from 'express';
import { asyncMiddleware } from '../middleware/async';
import { setCache } from '../middleware/cacheControl';
import { requireAuth } from '../middleware/auth';
import { getAllUsers, getUserById, createUser } from '../services/userService';

const router: Router = Router();

router.get('/', requireAuth, setCache(5), asyncMiddleware(
    async (_req: Request, res: Response): Promise<void> => {
    const result = await getAllUsers()
    res.json({ data: result });
  })
);


router.get('/:id', requireAuth, asyncMiddleware(
    async (req: Request, res: Response, _next: NextFunction): Promise<void> => {

    const userId: number = parseInt(req.params.id, 10);
    
    if (!userId || userId < 1) {
        // add if db not found user by id
      throw new Error('404');
    }
    const result = getUserById(userId)
    res.json({ data: result });
  })
);

router.post('/', requireAuth, asyncMiddleware(
    async(req: Request, res: Response, _next: NextFunction): Promise<void> => {
        // need zod validation
        const { username, email, password } = req.body
        
        const result = await createUser({ username, email, password })
        res.json(result)
    }
))

export default router;
