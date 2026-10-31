import { test, expect } from '@playwright/test'

test.describe('backend API', () => {
  test('responds to the health endpoint', async ({ request }) => {
    const response = await request.get('/')

    await expect(response).toBeOK()
    expect(await response.text()).toBe('Hello World')
  })

  test('rejects unauthenticated access to the current user endpoint', async ({ request }) => {
    const response = await request.get('auth/me')

    expect(response.status()).toBe(401)
    expect(await response.json()).toEqual({ message: 'token not found' })
  })

  test('rejects unauthenticated access to task and stats endpoints', async ({ request }) => {
    const [tasksResponse, statsResponse] = await Promise.all([
      request.get('task?status=pending'),
      request.get('stats/total-tasks?period=day'),
    ])

    expect(tasksResponse.status()).toBe(401)
    expect(statsResponse.status()).toBe(401)
  })

  test('validates sign-in input before reaching the controller', async ({ request }) => {
    const response = await request.post('auth/signin', {
      data: {
        email: 'not-an-email',
        password: 'short',
      },
    })

    expect(response.status()).toBe(400)
    expect((await response.json()).message).toEqual(expect.any(String))
  })

  test('validates sign-up input before reaching the controller', async ({ request }) => {
    const response = await request.post('auth/signup', {
      data: {
        name: 'A',
        email: 'not-an-email',
        password: 'short',
      },
    })

    expect(response.status()).toBe(400)
    expect((await response.json()).message).toEqual(expect.any(String))
  })
})
