import { describe, expect, it } from 'vitest';
import { loadConfig } from '../../src/config/env.js';

const baseEnv = {
  NODE_ENV: 'test',
  STOCKROOM_ENVIRONMENT: 'test',
  PORT: '3000',
  STOCKROOM_ORIGIN: 'http://127.0.0.1:5173',
  STOCKROOM_SERVE_MODE: 'maintenance',
  STOCKROOM_LOG_LEVEL: 'error',
  STOCKROOM_TRUST_PROXY_MODE: 'off',
} as const;

describe('loadConfig', () => {
  it('accepts maintenance mode without database secrets', () => {
    const config = loadConfig({ ...baseEnv });
    expect(config.STOCKROOM_SERVE_MODE).toBe('maintenance');
    expect(config.PORT).toBe(3000);
  });

  it('rejects open mode without MongoDB and owner bindings', () => {
    expect(() =>
      loadConfig({
        ...baseEnv,
        STOCKROOM_SERVE_MODE: 'open',
      }),
    ).toThrow(/Invalid configuration/);
  });

  it('rejects unknown STOCKROOM_ keys', () => {
    expect(() =>
      loadConfig({
        ...baseEnv,
        STOCKROOM_UNKNOWN_FLAG: 'true',
      }),
    ).toThrow(/Unknown STOCKROOM_ environment key/);
  });
});
