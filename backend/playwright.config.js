import { defineConfig } from '@playwright/test'

const port = process.env.PORT || '5500'
const serverOrigin = `http://127.0.0.1:${port}`
const baseURL = `${process.env.BACKEND_BASE_URL || `${serverOrigin}/api`}/`

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  webServer: process.env.BACKEND_BASE_URL
    ? undefined
    : {
        command: 'node index.js',
        url: `${serverOrigin}/`,
        reuseExistingServer: !process.env.CI,
      },
})
