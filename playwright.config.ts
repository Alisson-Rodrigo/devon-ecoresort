import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3001';

export default defineConfig({
  testDir: './tests',
  // Os cenários WebGL completos usam renderização por software no runner.
  timeout: process.env.CI ? 120_000 : 30_000,
  use: { baseURL, launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : undefined },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium', viewport: { width: 390, height: 844 } } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: process.env.CI ? 'node "$DEVON_TEST_RUNTIME/server.js"' : 'pnpm start --hostname 127.0.0.1 --port 3001',
    env: { HOSTNAME: '127.0.0.1', PORT: '3001' },
    url: baseURL,
  },
});
