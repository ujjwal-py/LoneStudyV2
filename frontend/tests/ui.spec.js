import { test, expect } from '@playwright/test'
import { mockApi, testTask } from './helpers/api-mocks'

test('navigates through the main routes and shows the not-found page', async ({ page }) => {
  await mockApi(page)
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'LONE STUDY' })).toBeVisible()
  await page.getByRole('button', { name: 'Settings', exact: true }).click()
  await expect(page).toHaveURL(/\/personalisation$/)
  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible()

  await page.goto('/unknown-route')
  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible()
  await page.getByRole('button', { name: 'Go to Home' }).click()
  await expect(page).toHaveURL(/\/$/)
})

test('changes theme and background settings', async ({ page }) => {
  await mockApi(page)
  await page.goto('/settings')

  const themeToggle = page.getByRole('button', { name: /Switch to/ })
  const initialPressed = await themeToggle.getAttribute('aria-pressed')
  await themeToggle.click()
  await expect(themeToggle).toHaveAttribute(
    'aria-pressed',
    initialPressed === 'true' ? 'false' : 'true',
  )

  const background = page.getByRole('button', { name: /BG 1/ })
  await background.click()
  await expect(background).toContainText('Currently selected')
})

test('shows profile statistics and changes the selected period', async ({ page }) => {
  await mockApi(page, {
    authenticated: true,
    tasks: [testTask],
    stats: {
      totalTasks: { result: [{ _id: false, count: 1 }] },
      totalMinutes: 45,
    },
  })
  await page.goto('/profile')

  await expect(page.getByText('45m', { exact: true })).toBeVisible()
  await expect(page.getByText('Total tasks in today:', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: 'This Week', exact: true }).click()
  await expect(page.getByText('Total tasks in this week:', { exact: false })).toBeVisible()
})

test('opens the music player and changes tracks', async ({ page }) => {
  await mockApi(page)
  await page.goto('/')

  await page.getByTitle('Toggle Music Player').click()
  await expect(page.getByRole('heading', { name: 'Lofi Hip Hop' })).toBeVisible()
  await page.getByAltText('Next').click()
  await expect(page.getByRole('heading', { name: 'Death Note' })).toBeVisible()
  await page.getByText('✕').click()
  await expect(
    page.getByRole('heading', { name: 'Death Note' }).locator('../..').locator('..'),
  ).toHaveClass(/opacity-0/)
})

test('keeps the main controls usable on a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await mockApi(page, { authenticated: true })
  await page.goto('/focus')

  await expect(page.locator('[title="Start"]')).toBeVisible()
  await expect(page.locator('[title="Pause"]')).toBeVisible()
  await expect(page.locator('[title="Restart"]')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Focus', exact: true })).toBeVisible()
})
