import { expect, test } from '@playwright/test';

test.describe('foundation bootstrap', () => {
  test('loads the Stockroom scaffold home page', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /inventory foundation/i })).toBeVisible();
    await expect(page.getByTestId('contracts-currency')).toContainText('INR');
  });
});
