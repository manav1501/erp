import pino from 'pino';
import type { AppConfig } from '../../config/env.js';

export function createLogger(config: Pick<AppConfig, 'STOCKROOM_LOG_LEVEL' | 'NODE_ENV'>) {
  void config.NODE_ENV;
  return pino({
    level: config.STOCKROOM_LOG_LEVEL,
    redact: {
      paths: [
        'req.headers.cookie',
        'req.headers.authorization',
        'password',
        'STOCKROOM_MONGODB_URI',
        'STOCKROOM_SESSION_SECRETS',
      ],
      censor: '[Redacted]',
    },
  });
}

export type AppLogger = ReturnType<typeof createLogger>;
