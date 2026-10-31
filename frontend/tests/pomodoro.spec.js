import { test, expect } from '@playwright/test'
import { mockApi } from './helpers/api-mocks'

test('keeps one timer pausable across route changes', async ({ page }) => {
  await mockApi(page, { authenticated: true })
  await page.goto('/focus')

  const timer = page.locator('main h1').first()
  await expect(timer).toHaveText('25:00')

  await page.locator('[title="Start"]').click()
  await expect(timer).not.toHaveText('25:00', { timeout: 2500 })

  await page.getByRole('link', { name: 'Settings', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Backgrounds' })).toBeVisible()
  await page.getByRole('link', { name: 'Focus', exact: true }).click()

  await page.locator('[title="Pause"]').click()
  const pausedTime = await timer.textContent()
  await page.waitForTimeout(1500)
  await expect(timer).toHaveText(pausedTime)

  await page.locator('[title="Start"]').click()
  await expect.poll(() => timer.textContent()).not.toBe(pausedTime)
})

test('restarts the timer at the beginning of a work session', async ({ page }) => {
  await mockApi(page, { authenticated: true })
  await page.goto('/focus')

  const timer = page.locator('main h1').first()
  await page.locator('[title="Start"]').click()
  await expect(timer).not.toHaveText('25:00', { timeout: 2500 })
  await page.locator('[title="Restart"]').click()

  await expect(timer).toHaveText('25:00')
  await expect(page.getByText('WORK SESSION', { exact: true })).toBeVisible()
})
