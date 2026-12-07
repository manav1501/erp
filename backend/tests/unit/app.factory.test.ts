import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { loadConfig } from '../../src/config/env.js';
import { createLogger } from '../../src/infrastructure/logging/logger.js';

describe('createApp', () => {
  it('imports and serves health without opening a database connection', async () => {
    const config = loadConfig({
      NODE_ENV: 'test',
      STOCKROOM_ENVIRONMENT: 'test',
      PORT: '3000',
      STOCKROOM_ORIGIN: 'http://127.0.0.1:5173',
      STOCKROOM_SERVE_MODE: 'maintenance',
      STOCKROOM_LOG_LEVEL: 'error',
      STOCKROOM_TRUST_PROXY_MODE: 'off',
    });
    const app = createApp({ config, logger: createLogger(config) });

    const response = await request(app).get('/api/v1/health');
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: 'maintenance',
      database: 'not_probed',
    });
  });
});
