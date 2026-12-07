import { Router } from 'express';
import type { AppConfig } from '../config/env.js';

export function createRouter(config: AppConfig): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    if (config.STOCKROOM_SERVE_MODE === 'maintenance') {
      res.status(200).json({
        status: 'maintenance',
        environment: config.STOCKROOM_ENVIRONMENT,
        database: 'not_probed',
      });
      return;
    }

    // Open mode still requires later P02 owner/session wiring before private admission.
    res.status(503).json({
      status: 'not_ready',
      reason: 'Open mode prerequisites (owner/session/schema) are not established in P01-S01',
    });
  });

  return router;
}
