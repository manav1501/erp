import { mountReleaseAssets } from './http/releaseAssets.js';
import express, { type Express, type RequestHandler } from 'express';
import helmet from 'helmet';
import type { AppConfig } from './config/env.js';
import { createRouter } from './http/router.js';
import type { AppLogger } from './infrastructure/logging/logger.js';
import {
  ApiProblem,
  apiResponseHeaders,
  handleApiError,
  writeProblem,
} from './http/apiResponse.js';
import type { AccessDependencies } from './modules/auth/accessRoutes.js';
import { RuntimeReadiness } from './infrastructure/database/health.js';
import { healthRoutes } from './http/healthRoutes.js';

export type AppDependencies = {
  config: AppConfig;
  logger: AppLogger;
  access?: Omit<AccessDependencies, 'config'>;
  readiness?: RuntimeReadiness;
};

const checkRequest: RequestHandler = (req, _res, next) => {
  const payload =
    req.headers['transfer-encoding'] !== undefined ||
    Number(req.headers['content-length'] ?? 0) > 0;
  if ((req.method === 'GET' || req.method === 'HEAD') && payload) {
    return next(new ApiProblem(422, 'INPUT_INVALID', 'A read request cannot have a body.'));
  }
  if (
    payload &&
    (!/^application\/json(?:\s*;\s*charset\s*=\s*(?:utf-8|"utf-8"))?$/i.test(
      req.headers['content-type'] ?? '',
    ) ||
      (req.headers['content-encoding'] !== undefined &&
        req.headers['content-encoding'] !== 'identity'))
  )
    return next(new ApiProblem(415, 'UNSUPPORTED_MEDIA_TYPE', 'Use uncompressed UTF-8 JSON.'));
  const query = req.originalUrl.split('?')[1];
  if (query && new URLSearchParams(query).size > 32)
    return next(new ApiProblem(422, 'INPUT_INVALID', 'Too many query fields.'));
  next();
};

function checkJson(text: string) {
  try {
    JSON.parse(text);
  } catch {
    return; // The JSON parser owns syntax errors.
  }
  const levels: (Set<string> | null)[] = [];
  for (const token of text.matchAll(/"(?:[^"\\]|\\.)*"\s*:?|[{}[\]]/gs)) {
    const value = token[0];
    if (value === '{' || value === '[') {
      levels.push(value === '{' ? new Set() : null);
      if (levels.length > 12)
        throw new ApiProblem(422, 'INPUT_INVALID', 'The request body is nested too deeply.');
    } else if (value === '}' || value === ']') levels.pop();
    else if (value.endsWith(':')) {
      const key = JSON.parse(value.slice(0, -1)) as string;
      const members = levels.at(-1);
      if (members?.has(key))
        throw new ApiProblem(422, 'INPUT_INVALID', 'The request body repeats a field.');
      members?.add(key);
    }
  }
}

/**
 * Injectable Express application factory.
 * Importing this module must not listen, connect to MongoDB, provision, seed, or reset.
 */
export function createApp(deps: AppDependencies): Express {
  const app = express();
  const { STOCKROOM_TRUST_PROXY_CIDRS: trustedCidrs, STOCKROOM_TRUST_PROXY_HOPS: trustedHops } =
    deps.config;
  app.set('trust proxy', trustedCidrs ?? trustedHops ?? false);

  app.disable('x-powered-by');
  app.disable('etag');
  app.enable('case sensitive routing');
  app.enable('strict routing');
  app.use(helmet());
  const readiness = deps.readiness ?? new RuntimeReadiness(deps.access?.db);
  app.use('/health', healthRoutes(deps.config.STOCKROOM_SERVE_MODE, readiness));

  app.use(
    '/api',
    apiResponseHeaders,
    (req, res, next) => {
      if (readiness.draining) {
        writeProblem(
          res,
          new ApiProblem(503, 'SERVICE_UNAVAILABLE', 'The service is temporarily unavailable.'),
          req.method,
        );
        return;
      }
      const release = readiness.trackRequest();
      res.once('finish', release);
      res.once('close', release);
      next();
    },
    (req, res, next) => {
      deps.logger.debug(
        { method: req.method, requestId: res.locals.requestId as string },
        'request',
      );
      next();
    },
    checkRequest,
    express.json({
      limit: 262_144,
      inflate: false,
      strict: false,
      verify: (_req, _res, buffer) => {
        let body: string;
        try {
          body = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(buffer);
        } catch {
          throw new ApiProblem(400, 'MALFORMED_JSON', 'The request body is malformed.');
        }
        checkJson(body);
      },
    }),
  );
  app.use('/api/v1', createRouter(deps.config, deps.access));
  app.use('/api', (req, res) =>
    writeProblem(res, new ApiProblem(404, 'NOT_FOUND', 'The route was not found.'), req.method),
  );
  app.use('/api', handleApiError);

  mountReleaseAssets(app, deps.config);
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
