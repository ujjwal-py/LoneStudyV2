import { test, expect } from '@playwright/test'
import { mockApi, testTask } from './helpers/api-mocks'

test('creates and focuses a task', async ({ page }) => {
  await mockApi(page, { authenticated: true })
  await page.goto('/todo')

  await expect(page.getByRole('heading', { name: 'Todo List' })).toBeVisible()
  await page.locator('input[name="title"]').fill('Read a chapter')
  await page.locator('input[name="cycles"]').fill('2')
  await page.getByRole('button', { name: 'Add Task' }).click()

  await expect(page.getByText('Task added successfully!', { exact: true })).toBeVisible()
  await expect(page.getByText('Read a chapter', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Focus', exact: true }).click()

  await expect(page).toHaveURL(/\/todo$/)
  await page.getByRole('link', { name: 'Focus', exact: true }).click()
  await expect(page.getByText(testTask.title, { exact: true })).toBeVisible()
})

test('shows the empty task state', async ({ page }) => {
  await mockApi(page, { authenticated: true })
  await page.goto('/todo')

  await expect(page.getByText('No active tasks yet. Create one to get started!', { exact: true })).toBeVisible()
})

test('marks a task complete and removes it from active tasks', async ({ page }) => {
  await mockApi(page, { authenticated: true, tasks: [testTask] })
  await page.goto('/todo')

  await expect(page.getByText(testTask.title, { exact: true })).toBeVisible()
  await page.getByTitle('Mark as completed').click()

  await expect(page.getByText('No active tasks yet. Create one to get started!', { exact: true })).toBeVisible()
})

test('shows a task creation error', async ({ page }) => {
  await mockApi(page, { authenticated: true, createTaskError: true })
  await page.goto('/todo')

  await page.locator('input[name="title"]').fill('Failed task')
  await page.getByRole('button', { name: 'Add Task' }).click()

  await expect(page.getByText('Unable to create task', { exact: true })).toBeVisible()
})
