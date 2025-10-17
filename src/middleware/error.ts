import { Request, Response, ErrorRequestHandler } from 'express';
import logger from '../startup/logging';
import { ErrorResponse } from '../types';

//This is the middleware to centralize common error return messages
const errorHandler: ErrorRequestHandler = (err: Error, req: Request, res: Response): void => {
  
    logger.error(`Error: Failed with error: ${err.message || '500'} of a request of ${req.method} ${req.originalUrl} at ${new Date().toISOString()}`);

    const errorResponses: Record<string, { status: number; message: string }> = {
        '401': { status: 401, message: 'Unauthorized: Invalid or missing token.' },
        '404': { status: 404, message: 'Not Found' },
        '400': { status: 400, message: 'Bad Request' },
        '403': { status: 403, message: 'Forbidden' },
        '409': { status: 409, message: 'Conflict' },
        '422': { status: 422, message: 'Unprocessable Entity' },
    };

  const errorResponse = errorResponses[err.message];
  
  if (errorResponse) {
    res.status(errorResponse.status).json({ error: errorResponse.message } as ErrorResponse);
    return;
  }

  res.status(500).json({ error: 'Internal Server Error' } as ErrorResponse);
};

export default errorHandler;
