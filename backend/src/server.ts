import { loadConfig } from './config/env.js';
import { createApp } from './app.js';
import { createLogger } from './infrastructure/logging/logger.js';

/**
 * Process entry. Explicit startup only — no implicit schema/seed/reset.
 * Connected DB/session wiring is established in P01-S02 / P02.
 */
async function main(): Promise<void> {
  const config = loadConfig();
  const logger = createLogger(config);
  const app = createApp({ config, logger });

  const host = config.STOCKROOM_ENVIRONMENT === 'local' ? '127.0.0.1' : '0.0.0.0';
  const server = app.listen(config.PORT, host, () => {
    logger.info(
      {
        host,
        port: config.PORT,
        mode: config.STOCKROOM_SERVE_MODE,
        environment: config.STOCKROOM_ENVIRONMENT,
      },
      'API listening',
    );
  });

  const shutdown = (signal: string) => {
    logger.info({ signal }, 'Shutting down');
    server.close(() => process.exit(0));
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Unknown startup failure';
  console.error(message);
  process.exit(1);
});
