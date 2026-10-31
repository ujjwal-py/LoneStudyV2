import { test, expect } from '@playwright/test'
import { mockApi } from './helpers/api-mocks'

test('shows the API error message when sign in fails', async ({ page }) => {
  await mockApi(page)
  await page.goto('/auth')

  await page.locator('input[name="email"]').fill('test@example.com')
  await page.locator('input[name="password"]').fill('wrong-password')
  await page.locator('form').getByRole('button', { name: 'Sign In', exact: true }).click()

  await expect(page.getByText('Wrong password', { exact: true })).toBeVisible()
})

test('redirects unauthenticated users away from protected pages', async ({ page }) => {
  await mockApi(page)
  await page.goto('/todo')

  await expect(page).toHaveURL(/\/auth$/)
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible()
})

test('shows a client-side error when sign-up passwords do not match', async ({ page }) => {
  await mockApi(page)
  await page.goto('/auth')
  await page.getByRole('button', { name: 'Sign Up', exact: true }).first().click()

  await page.locator('input[name="name"]').fill('Test User')
  await page.locator('input[name="email"]').fill('test@example.com')
  await page.locator('input[name="password"]').fill('password123')
  await page.locator('input[name="confirmPassword"]').fill('different123')
  await page.locator('form').getByRole('button', { name: 'Sign Up', exact: true }).click()

  await expect(page.getByText("Passwords doesn't match", { exact: true })).toBeVisible()
})

test('signs up successfully and opens the profile page', async ({ page }) => {
  await mockApi(page)
  await page.goto('/auth')
  await page.getByRole('button', { name: 'Sign Up', exact: true }).first().click()

  await page.locator('input[name="name"]').fill('Test User')
  await page.locator('input[name="email"]').fill('valid@example.com')
  await page.locator('input[name="password"]').fill('password123')
  await page.locator('input[name="confirmPassword"]').fill('password123')
  await page.locator('form').getByRole('button', { name: 'Sign Up', exact: true }).click()

  await expect(page).toHaveURL(/\/profile$/, { timeout: 3000 })
  await expect(page.getByRole('heading', { name: 'Test User' })).toBeVisible()
})

test('keeps an authenticated session after a page reload', async ({ page }) => {
  await mockApi(page, { authenticated: true })
  await page.goto('/profile')
  await expect(page.getByRole('heading', { name: 'Test User' })).toBeVisible()

  await page.reload()

  await expect(page).toHaveURL(/\/profile$/)
  await expect(page.getByText('test@example.com', { exact: true })).toBeVisible()
})

test('signs out and redirects to auth', async ({ page }) => {
  await mockApi(page, { authenticated: true })
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Sign Out' }).click()

  await expect(page).toHaveURL(/\/auth$/, { timeout: 3000 })
})
