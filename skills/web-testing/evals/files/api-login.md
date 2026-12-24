# Notes from the test-infra channel

Playwright 1.66, 4 workers, `fullyParallel: true`.

## 1. `tests/auth.setup.ts`

```ts
import { test as setup, expect } from '@playwright/test';

setup('log in through the API', async ({ request, context }) => {
  const res = await request.post('/api/session', {
    data: { email: process.env.E2E_EMAIL, password: process.env.E2E_PASSWORD },
  });
  expect(res.ok()).toBeTruthy();               // passes, the response has Set-Cookie: sid=...
  await context.storageState({ path: 'playwright/.auth/user.json' });
});
```

`user.json` is `{"cookies":[],"origins":[]}` and every test lands on /login.

## 2. `tests/fixtures.ts`

```ts
const ACCOUNTS = ['e2e-0', 'e2e-1', 'e2e-2', 'e2e-3'];   // one per worker

export const test = base.extend<{}, { account: string }>({
  account: [async ({}, use, workerInfo) => {
    const name = ACCOUNTS[workerInfo.workerIndex];
    if (!name) throw new Error(`no account for worker ${workerInfo.workerIndex}`);
    await use(name);
  }, { scope: 'worker' }],
});
```

Green runs are fine. As soon as one test fails, later tests die with `no account for worker 4`, then 5, 6...

## 3. `tests/session.spec.ts`

```ts
test('warns after two idle hours', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-03-01T10:00:00Z') });
  await page.goto('/dashboard');
  await page.clock.fastForward('02:00');
  await expect(page.getByRole('alertdialog', { name: 'Still there?' })).toBeVisible();   // never appears
});
```

The feature works when we wait two hours by hand.

## 4. `tests/projects.spec.ts`

```ts
test('deletes a project', async ({ page }) => {
  await page.goto('/projects/42');
  await page.getByRole('button', { name: 'Delete project' }).click();   // opens window.confirm()
  page.on('dialog', dialog => dialog.accept());
  await expect(page.getByText('Project deleted')).toBeVisible();        // fails
});
```

No error at the click. The project is simply still there.
