import { Router } from 'express';
import type { RuntimeReadiness } from '../infrastructure/database/health.js';

export function healthRoutes(mode: 'open' | 'maintenance', readiness: RuntimeReadiness): Router {
  const router = Router({ strict: true, caseSensitive: true });
  router.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  for (const path of ['/live', '/ready']) {
    router.all(path, async (req, res) => {
      if (req.method === 'OPTIONS') {
        res.set('Allow', 'GET, HEAD, OPTIONS').status(204).end();
        return;
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.set('Allow', 'GET, HEAD, OPTIONS').status(405).json({ status: 'methodNotAllowed' });
        return;
      }
      if (path === '/live') {
        res.json({ status: 'ok' });
        return;
      }
      const ready = await readiness.ready();
      res
        .status(ready ? 200 : 503)
        .json(ready ? { status: 'ready', mode } : { status: 'notReady' });
    });
  }
  router.use((_req, res) => {
    res.status(404).json({ status: 'notFound' });
  });
  return router;
}
