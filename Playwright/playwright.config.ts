import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Location of Playwright test files
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only usage in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI
  workers: process.env.CI ? 1 : undefined,

  // Generate an HTML test report
  reporter: 'html',

  // Common settings for all tests
  use: {
    // Run browser in visible mode
    headless: false,

    // Slow down actions for easier observation
    launchOptions: {
      slowMo: 1000,
    },

    // Collect trace when a test is retried
    trace: 'on-first-retry',
  },

  // Browser configuration --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  
  
  
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],    
});