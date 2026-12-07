import { defineConfig, devices } from '@playwright/test';

// The one place the site address is set.
// Not set  -> the tests run against the small practice app in demo-app/ on port 4173.
// Set it   -> the tests run against whatever address you give, e.g.
//             BASE_URL=https://interviewman.com npx playwright test
const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',

  // Run test files at the same time. Set workers to 1 if you want to watch them one by one.
  fullyParallel: true,

  // On CI, fail if a test.only was left in the code by mistake.
  forbidOnly: !!process.env.CI,

  // A test that fails on CI is retried twice, because shared CI machines are slow.
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: BASE_URL,
    // Use the full Chromium browser, not the lighter "headless shell" Playwright
    // uses by default: the headless shell has no microphone, so TC-015 cannot pass on it.
    channel: 'chromium',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    // A fake microphone so the microphone tests behave the same on any machine.
    launchOptions: { args: ['--use-fake-device-for-media-stream'] },
  },

  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],

  // Starts the practice app automatically. It is skipped when BASE_URL is set,
  // because then the tests are pointed at a real site instead.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'node demo-app/serve.mjs',
        url: 'http://127.0.0.1:4173',
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
});
