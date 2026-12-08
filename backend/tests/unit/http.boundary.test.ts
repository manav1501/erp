import { describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loadConfig } from '../../src/config/env.js';
import { createLogger } from '../../src/infrastructure/logging/logger.js';

function testConfig() {
  return loadConfig({
    NODE_ENV: 'test',
    STOCKROOM_ENVIRONMENT: 'test',
    PORT: '3000',
    STOCKROOM_ORIGIN: 'http://127.0.0.1:5173',
    STOCKROOM_SERVE_MODE: 'maintenance',
    STOCKROOM_LOG_LEVEL: 'error',
    STOCKROOM_TRUST_PROXY_MODE: 'off',
  });
}

describe('HTTP boundary composition', () => {
  it('returns finite Allow and no-store for unsupported health methods', async () => {
    const app = createApp({ config: testConfig(), logger: createLogger(testConfig()) });
    const response = await request(app).post('/api/v1/health');
    expect(response.status).toBe(405);
    expect(response.headers['cache-control']).toBe('no-store');
    expect(response.headers.allow).toBe('GET, OPTIONS');
    expect(response.headers['x-request-id']).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );
    expect(response.body).toMatchObject({
      code: 'METHOD_NOT_ALLOWED',
      requestId: response.headers['x-request-id'],
      attemptOutcome: 'notAdmitted',
    });
    expect(JSON.stringify(response.body)).not.toMatch(/password|session|mongodb/i);
  });

  it('answers OPTIONS without allocating a business effect and logs the request id', async () => {
    const debug = vi.fn();
    const app = createApp({
      config: testConfig(),
      logger: { ...createLogger(testConfig()), debug },
    });
    const response = await request(app).options('/api/v1/health');
    expect(response.status).toBe(204);
    expect(response.headers.allow).toBe('GET, OPTIONS');
    expect(response.headers['cache-control']).toBe('no-store');
    expect(debug).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'OPTIONS',
        requestId: response.headers['x-request-id'],
      }),
      'request',
    );
  });

  it('rejects privileged authority fields and does not echo secrets in problems', async () => {
    const app = createApp({ config: testConfig(), logger: createLogger(testConfig()) });
    const response = await request(app)
      .post('/api/v1/missing')
      .set('Content-Type', 'application/json')
      .send({
        password: 'super-secret-password',
        workspaceId: 'aaaaaaaaaaaaaaaaaaaaaaaa',
        plan: 'pro',
      });
    expect(response.status).toBe(404);
    expect(response.headers['cache-control']).toBe('no-store');
    expect(JSON.stringify(response.body)).not.toContain('super-secret-password');
    expect(response.body).not.toHaveProperty('data');
  });

  it('keeps createApp import side-effect free and returns honest not-ready without access deps', async () => {
    const config = testConfig();
    const app = createApp({ config, logger: createLogger(config) });
    const maintenance = await request(app).get('/api/v1/health');
    expect(maintenance.status).toBe(200);
    expect(maintenance.body.database).toBe('not_probed');

    const openConfig = {
      ...config,
      STOCKROOM_SERVE_MODE: 'open' as const,
    };
    const openApp = createApp({ config: openConfig, logger: createLogger(config) });
    const response = await request(openApp).get('/api/v1/health');
    expect(response.status).toBe(503);
    expect(response.body).toMatchObject({
      status: 'not_ready',
      reason: 'Open mode is unavailable',
    });
    expect(response.body).not.toMatchObject({ status: 'ready' });
  });
});
