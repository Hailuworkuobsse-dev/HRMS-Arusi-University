import winston from 'winston';
import 'winston-daily-rotate-file';
import { config } from '../config';
import fs from 'fs';
const logDir = 'logs';
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
export const logger = winston.createLogger({
  level: config.logLevel,
  format: winston.format.combine(winston.format.timestamp(), winston.format.errors({ stack: true }), winston.format.json()),
  transports: [
    new winston.transports.Console({ format: winston.format.simple() }),
    new winston.transports.DailyRotateFile({ filename: `${logDir}/error-%DATE%.log`, datePattern: 'YYYY-MM-DD', level: 'error' }),
    new winston.transports.DailyRotateFile({ filename: `${logDir}/combined-%DATE%.log`, datePattern: 'YYYY-MM-DD' }),
  ],
});
