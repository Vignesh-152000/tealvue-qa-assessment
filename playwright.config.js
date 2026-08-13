const fs = require('fs');
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

const authDir = 'playwright/.auth';
const storageStatePath = process.env.PW_STORAGE_STATE || `${authDir}/tealvue-auth.json`;

module.exports = defineConfig({
  testDir: './automation/tests',
  timeout: 30000,
  expect: {
    timeout: 10000,
  },
  fullyParallel: false,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: process.env.TEALVUE_BASE_URL || 'https://manage.tealvue.in',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true,
    viewport: { width: 1440, height: 1200 },
    ignoreHTTPSErrors: true,
    ...(fs.existsSync(storageStatePath) ? { storageState: storageStatePath } : {}),
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
