import { Application } from 'express';
import express from 'express';
import config from 'config';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import baseRouter from '../routes/base';
import usersRouter from '../routes/users';
import loginRouter from '../routes/login';
import errorHandler from '../middleware/error';
import authenticationStrategy from '../middleware/passport';
import { AppConfig } from '../types';

//This is the seperation of all routes from index. This file includes:
//helmet middleware
//cors middleware
//express.json() middleware
//cookie-parser middleware
//Authentication strategy middleware
//routes group of routes/end-points
//error middleware
export default (app: Application): void => {
  const appConfig = config as unknown as AppConfig;
  app.use(helmet());
  app.use(cors(appConfig.cors));
  app.use(express.json());
  app.use(cookieParser());
  authenticationStrategy(app);
  app.use('/', baseRouter);
  app.use(`${appConfig.basePath}/login`, loginRouter);
  app.use(`${appConfig.basePath}/users`, usersRouter);
  app.use(errorHandler);
};
