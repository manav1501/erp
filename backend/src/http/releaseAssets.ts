import express, { type Express } from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { AppConfig } from '../config/env.js';
const root = fileURLToPath(new URL('../../../frontend/dist/', import.meta.url));
export function requireReleaseAssets(config: AppConfig) {
  if (config.NODE_ENV === 'production' && !existsSync(root + 'index.html'))
    throw new Error('Compiled frontend artifact is unavailable');
}
export function mountReleaseAssets(app: Express, config: AppConfig) {
  requireReleaseAssets(config);
  if (!existsSync(root + 'index.html')) return;
  app.use((req, res, next) => {
    if (req.path.endsWith('.map') || req.path.split('/').some((p) => p.startsWith('.')))
      return res.sendStatus(404);
    next();
  });
  app.use(
    '/assets',
    express.static(root + 'assets', {
      index: false,
      dotfiles: 'deny',
      immutable: true,
      maxAge: '1y',
      fallthrough: false,
    }),
  );
  app.use(
    express.static(root, {
      index: false,
      dotfiles: 'deny',
      maxAge: 0,
      setHeaders: (res) => res.setHeader('Cache-Control', 'no-cache'),
    }),
  );
  app.use((req, res, next) => {
    if (
      !['GET', 'HEAD'].includes(req.method) ||
      !/^\/(?:$|login\/?$|(?:app|demo)(?:\/|$))/.test(req.path)
    )
      return next();
    res.setHeader('Cache-Control', 'no-store');
    return res.sendFile(root + 'index.html');
  });
}
