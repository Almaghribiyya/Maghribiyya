import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'
const wk = process.env.SA_WEBKIT
const bin = process.env.SA_CHROMIUM
const chromium = {
  browserName: 'chromium' as const,
  launchOptions: bin ? { executablePath: bin } : {},
}
const touch = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }
export default defineConfig({
  testDir: 'e2e',
  use: { baseURL, trace: 'retain-on-failure' },
  reporter: 'list',
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: [
    { name: 'desktop', use: { ...chromium, viewport: { width: 1366, height: 768 } } },
    { name: 'android', use: { ...chromium, ...touch, viewport: { width: 360, height: 800 } } },
    {
      name: 'ios',
      use: {
        browserName: 'webkit',
        launchOptions: wk ? { executablePath: wk } : {},
        ...touch,
        viewport: { width: 390, height: 844 },
      },
    },
    {
      name: 'landscape',
      use: {
        browserName: 'webkit',
        launchOptions: wk ? { executablePath: wk } : {},
        ...touch,
        viewport: { width: 740, height: 360 },
        reducedMotion: 'reduce',
      },
    },
  ],
})
