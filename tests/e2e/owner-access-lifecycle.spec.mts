import { expect, test, type Request } from '@playwright/test';
import { withOwnerBrowser } from '../../backend/tests/support/ownerBrowser.js';

test.use({ trace: 'off', screenshot: 'off', video: 'off' });

test('reconciles an unconfirmed settings save and retires another tab on logout', async ({
  page,
  context,
}) => {
  await withOwnerBrowser(async ({ origin, email, password }) => {
    await page.goto(origin + '/app/settings');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
    const second = await context.newPage();
    try {
      await second.goto(origin + '/app/settings');
      await expect(second.getByLabel('Workspace name')).toHaveValue('Synthetic Workspace');
      const privateDemoRequests: string[] = [];
      function recordPrivateRequest(request: Request) {
        const path = new URL(request.url()).pathname;
        if (path.startsWith('/api/v1/auth') || path === '/api/v1/me')
          privateDemoRequests.push(path);
      }
      second.on('request', recordPrivateRequest);
      await second.goto(origin + '/demo');
      await expect(second.getByRole('heading', { name: 'Demo unavailable' })).toBeVisible();
      expect(privateDemoRequests).toHaveLength(0);
      second.off('request', recordPrivateRequest);
      await second.goto(origin + '/app/settings');
      await expect(second.getByLabel('Workspace name')).toHaveValue('Synthetic Workspace');
      let admitted = 0;
      let responseStatus = 0;
      await page.route('**/api/v1/workspace', async (route) => {
        if (route.request().method() !== 'PATCH') return route.continue();
        ++admitted;
        const response = await route.fetch();
        responseStatus = response.status();
        await response.dispose();
        await route.abort();
      });
      await page.getByLabel('Workspace name').fill('Confirmed through reload');
      await page.getByRole('button', { name: 'Save workspace' }).click();
      await expect(page.getByRole('alert')).toContainText('could not be confirmed');
      await expect(page.getByRole('button', { name: 'Save workspace' })).toBeDisabled();
      expect(responseStatus).toBe(200);
      expect(admitted).toBe(1);
      await page.getByRole('button', { name: 'Reload workspace' }).click();
      await expect(page.getByRole('alert')).toHaveCount(0);
      await expect(page.getByLabel('Workspace name')).toHaveValue('Confirmed through reload');
      expect(admitted).toBe(1);
      await page.getByRole('button', { name: 'Sign out' }).click();
      await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled();
      await expect(second.getByRole('button', { name: 'Sign in' })).toBeEnabled();
      await expect(second.getByLabel('Workspace name')).toHaveCount(0);
    } finally {
      await second.close();
    }
  });
});
