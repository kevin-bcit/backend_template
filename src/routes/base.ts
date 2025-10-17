import { Router, Request, Response } from 'express';
import { asyncMiddleware } from '../middleware/async';

//This is the base route to handle homepage request
const router: Router = Router();

router.get('/',asyncMiddleware(async (_req: Request, res: Response): Promise<void> => {
    res.send(
      '<h1>This is the homepage of template node.js express backend</h1>' +
      '<p>To try other endpoints, please authenticate with route /login</p>' +
      '<p>Use the token to reach endpoint. E.g. /api/users</p>'
    );
  })
);

export default router;
