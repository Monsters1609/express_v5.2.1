// src/helpers/logs/logger.config.ts
import { LoggerOptions } from 'pino';

export const loggerConfig: LoggerOptions = {
    level: process.env.LOG_LEVEL ?? 'info',
    base: {
        service: process.env.SERVICE_NAME ?? 'my-api',
        env: process.env.NODE_ENV ?? 'development',
    },
    redact: {
        paths: ['password', '*.password', '*.token', '*.secret', 'req.headers.authorization', 'req.headers.cookie'],
        censor: '[REDACTED]',
    },
    timestamp: () => `,"time":"${new Date().toISOString()}"`,
    serializers: {
        err: (err: Error) => ({
            type: err.constructor.name,
            message: err.message,
            stack: err.stack,
        }),
    },
    ...(process.env.NODE_ENV === 'development'
        ? {
              transport: {
                  target: 'pino-pretty',
                  options: {
                      colorize: true,
                      translateTime: 'SYS:yyyy-mm-dd HH:MM:ss.l',
                      // Ẩn các trường mặc định không cần thiết
                      ignore: 'pid,hostname,service,env,time',
                      singleLine: false,
                      // ✅ Điểm mấu chốt: Định dạng lại message, thêm tiền tố [name] phía trước
                      // {if name} là cú pháp có điều kiện của pino-pretty: chỉ hiển thị khi trường name tồn tại
                      messageFormat: '{if name}[{name}] {end}{msg}',
                  },
              },
          }
        : {}),
};
