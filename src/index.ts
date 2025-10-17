import 'dotenv/config';
import express, { Application } from 'express';
import logger from './startup/logging';
import initializeRoutes from './startup/routes';
import initializeConfig from './startup/config';

const app: Application = express();

// Initialize all startup modules
initializeRoutes(app);
initializeConfig();

const port: number = Number(process.env.PORT) || 8000;

app.listen(port, (): void => {
  logger.info(`Server is listening on port ${port}`);
});
