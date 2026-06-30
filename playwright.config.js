// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration.
 * Runs the suite against the public SauceDemo demo site.
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  // Fail the build on CI if test.only is accidentally left in the source.
  forbidOnly: !!process.env.CI,
  // Retry flaky tests on CI only.
  retries: process.env.CI ? 2 : 0,
  // Limit workers on CI for stable, reproducible runs.
  workers: process.env.CI ? 1 : undefined,
  // Generate an HTML report (used as the CI pipeline artifact).
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
