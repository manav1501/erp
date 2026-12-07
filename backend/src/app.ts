import express, { type Express } from 'express';
import helmet from 'helmet';
import type { AppConfig } from './config/env.js';
import { createRouter } from './http/router.js';
import type { AppLogger } from './infrastructure/logging/logger.js';

export type AppDependencies = {
  config: AppConfig;
  logger: AppLogger;
};

/**
 * Injectable Express application factory.
 * Importing this module must not listen, connect to MongoDB, provision, seed, or reset.
 */
export function createApp(deps: AppDependencies): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(express.json({ limit: 262_144 }));

  app.use((req, _res, next) => {
    deps.logger.debug({ method: req.method, path: req.path }, 'request');
    next();
  });

  app.use('/api/v1', createRouter(deps.config));

  app.use((_req, res) => {
    res.status(404).json({
      type: 'about:blank',
      title: 'Not Found',
      status: 404,
      detail: 'Route not found',
      code: 'NOT_FOUND',
    });
  });

  return app;
}
