import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load local .env variables when running outside GitHub Actions
dotenv.config();

export default defineConfig({
  // Root folder containing smoke, e2e, api, and visual specs
  testDir: './tests',
  // Maximum time per test (30 seconds)
  timeout: 30_000,
  // Run tests inside each file in parallel across workers
  fullyParallel: true,
  // Retry failed tests up to 2 times in CI to catch transient network blips
  retries: process.env.CI ? 2 : 0,
  // Use 4 parallel workers in CI (matches your ~7.4s 15-test run)
  workers: process.env.CI ? 4 : undefined,
  // Save HTML + JUnit reports into reports/ (uploaded by playwright.yml)
  reporter: [
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
  ],
  // Save failure screenshots, videos, and traces into test-results/
  outputDir: 'test-results',
  // One-time UI login saves playwright/.auth/user.json before tests start
  globalSetup: require.resolve('./scripts/global-setup'),
  globalTeardown: require.resolve('./scripts/global-teardown'),
  use: {
    // Base URL from GitHub Variable BASE_URL (or .env locally)
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    // Map getByTestId('...') to SauceDemo's data-test="..." attribute
    testIdAttribute: 'data-test',
    // Reuse pre-authenticated session across all tests unless overridden
    storageState: 'playwright/.auth/user.json',
    // Explicit desktop viewport so headless Linux matches local layout
    viewport: { width: 1280, height: 720 },
    // Capture rich debug artifacts only when something fails
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'smoke',
      testMatch: /tests\/smoke\/.*\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'e2e-chromium',
      testMatch: /tests\/e2e\/.*\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.ts/,
    },
    {
      name: 'visual',
      testMatch: /tests\/visual\/.*\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});