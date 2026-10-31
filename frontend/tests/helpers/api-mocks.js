export const testUser = {
  _id: 'user-1',
  name: 'Test User',
  email: 'test@example.com',
  createdAt: '2026-01-01T00:00:00.000Z',
}

export const testTask = {
  _id: 'task-1',
  title: 'Read a chapter',
  cycles: 2,
  cycles_done: 0,
  minutes: 0,
  completed: false,
}

export async function mockApi(
  page,
  {
    authenticated = false,
    tasks = [],
    createTaskError = false,
    stats = {},
  } = {},
) {
  let currentTasks = [...tasks]
  let isAuthenticated = authenticated

  await page.route('**/auth/me', async (route) => {
    if (!isAuthenticated) {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'token not found' }),
      })
      return
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(testUser),
    })
  })

  await page.route('**/auth/signin', async (route) => {
    if (route.request().postDataJSON().email === 'valid@example.com') {
      isAuthenticated = true
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Successfully signed in', user: testUser._id }),
      })
      return
    }

    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Wrong password' }),
    })
  })

  await page.route('**/auth/signup', async (route) => {
    isAuthenticated = true
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Successfully registered', user: testUser._id }),
    })
  })

  await page.route('**/auth/logout', async (route) => {
    isAuthenticated = false
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Successfully logged out' }),
    })
  })

  await page.route('**/task**', async (route) => {
    const request = route.request()
    const method = request.method()
    const url = new URL(request.url())

    if (method === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(currentTasks),
      })
      return
    }

    if (method === 'POST') {
      if (createTaskError) {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ message: 'Unable to create task' }),
        })
        return
      }

      const body = request.postDataJSON()
      const createdTask = {
        ...body,
        _id: `task-${currentTasks.length + 1}`,
      }
      currentTasks = [...currentTasks, createdTask]
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Task created successfully', task: createdTask }),
      })
      return
    }

    if (method === 'PUT') {
      const taskId = url.pathname.split('/').pop()
      currentTasks = currentTasks.map((task) =>
        task._id === taskId ? { ...task, ...request.postDataJSON() } : task,
      )
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Task Updated' }),
      })
      return
    }

    await route.continue()
  })

  await page.route('**/stats/**', async (route) => {
    const isMinutes = route.request().url().includes('total-minutes')
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(
        isMinutes
          ? { result: [{ totalMinutes: stats.totalMinutes ?? 0 }] }
          : stats.totalTasks ?? { result: [{ _id: false, count: currentTasks.length }] },
      ),
    })
  })

  await page.route('https://www.youtube.com/**', (route) => route.abort())
}
