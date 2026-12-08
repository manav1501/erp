import { defineConfig, devices } from '@playwright/test';

/**
 * Root Playwright configuration for foundation and later browser journeys.
 * S01 uses a bounded bootstrap smoke only; full AT/matrix remains later.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  timeout: 120_000,
  use: {
    baseURL: 'http://127.0.0.1:4173',

    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testMatch: '**/owner-settings.spec.mts',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testMatch: '**/owner-settings.spec.mts',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'chrome',
      testMatch: '**/owner-settings.spec.mts',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
    {
      name: 'edge',
      testMatch: '**/owner-settings.spec.mts',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
  webServer: {
    command:
      'pnpm --filter @stockroom/web exec vite preview --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
