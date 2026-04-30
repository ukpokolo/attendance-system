import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: [
    {
      command: 'npm run api', // json-server only
      url: 'http://localhost:3001', // wait until THIS is ready
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'npm run dev', // next.js only
      url: 'http://localhost:3000', // wait until THIS is ready
      reuseExistingServer: !process.env.CI,
    },
  ],
});
