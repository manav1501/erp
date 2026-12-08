import { expect, test } from '@playwright/test';
import { withOwnerBrowser } from '../../backend/tests/support/ownerBrowser.js';

test.use({ trace: 'off', screenshot: 'off', video: 'off' });

test.describe('owner settings on the real API', () => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ]) {
    test(
      'signs in, reviews settings, and signs out at ' + viewport.width + 'px',
      async ({ page }) => {
        await withOwnerBrowser(async ({ origin, email, password }) => {
          await page.setViewportSize(viewport);
          await page.goto(origin + '/app/settings');
          await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
          await page.getByLabel('Email').fill(email);
          await page.getByLabel('Password').fill(password);
          await page.getByRole('button', { name: 'Sign in' }).click();
          await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible({
            timeout: 15_000,
          });
          await page.getByLabel('Owner name').fill('Edited Owner');
          await page.getByRole('button', { name: 'Save profile' }).click();
          await expect(page.getByText('Owner profile saved.')).toBeVisible();
          await page.getByLabel('Workspace name').fill('Edited Workspace');
          await page.getByRole('combobox', { name: 'Base currency' }).selectOption('JPY');
          await page.getByRole('button', { name: 'Save workspace' }).click();
          const review = page.getByRole('dialog', { name: 'Review base currency change' });
          await expect(review).toBeVisible();
          await expect(review.getByText(/INR to JPY/)).toBeVisible();
          await review.getByRole('button', { name: 'Confirm change' }).click();
          await expect(page.getByText('Workspace settings saved.')).toBeVisible();
          await page.reload();
          await expect(page.getByLabel('Workspace name')).toHaveValue('Edited Workspace');
          await expect(page.getByRole('combobox', { name: 'Base currency' })).toHaveValue('JPY');
          await page.getByLabel('Workspace name').fill('Unsaved Workspace');
          await page.getByRole('button', { name: 'Sign out' }).click();
          const unsaved = page.getByRole('dialog', { name: 'Leave without saving?' });
          await expect(unsaved).toBeVisible();
          await unsaved.getByRole('button', { name: 'Stay' }).click();
          await expect(page.getByLabel('Workspace name')).toHaveValue('Unsaved Workspace');
          await page.getByRole('button', { name: 'Sign out' }).click();
          await unsaved.getByRole('button', { name: 'Leave', exact: true }).click();
          await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled();
          await page.goto(origin + '/app/settings');
          await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
        });
      },
    );
  }
});
