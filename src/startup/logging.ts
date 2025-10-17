import winston, { Logger } from 'winston';
import config from 'config';
import { AppConfig } from '../types';

const appConfig = config as unknown as AppConfig;

//This is the seperation of DB from index. This file includes:
//log settings
//unhandle rejection before server start
//configure and export a ready-to-use logger instance
const logger: Logger = winston.createLogger({
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: `${appConfig.logging.folder}/${appConfig.logging.combinedLogs}`}),
  ],
  exceptionHandlers: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: `${appConfig.logging.folder}/${appConfig.logging.exceptionHandlers}`}),
  ],
  rejectionHandlers: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: `${appConfig.logging.folder}/${appConfig.logging.exceptionHandlers}`}),
  ],
});


//Re-emit unhandled rejections as exceptions
//This ensures they are caught by the exception handlers
process.on('unhandledRejection', (reason: any): void => {
  throw reason;
});

export default logger;
