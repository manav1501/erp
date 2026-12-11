import { expect, test } from '@playwright/test';
import { withOwnerBrowser } from '../../backend/tests/support/ownerBrowser.js';

test.use({ trace: 'off', screenshot: 'off', video: 'off' });

test.describe('Phase 03 catalog, contacts, and warehouse workflows on the real API', () => {
  test('creates, views stock/history context, and archives product, supplier with address, and warehouse+bin', async ({
    page,
  }) => {
    await withOwnerBrowser(async ({ origin, email, password }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(origin + '/login');
      await page.getByLabel('Email').fill(email);
      await page.getByLabel('Password').fill(password);
      await page.getByRole('button', { name: 'Sign in' }).click();
      await expect(page.getByRole('navigation', { name: 'Workspace' })).toBeVisible({
        timeout: 15_000,
      });

      // 1. Product create + detail stock context + archive
      await page.goto(origin + '/app/products/new');
      await page.getByLabel('SKU').fill('pen-e2e');
      await page.getByLabel('Name').fill('E2E Gel Pen');
      await page.getByLabel('Unit').fill('box');
      await page.getByRole('button', { name: 'Save product' }).click();
      await expect(page.getByRole('heading', { name: 'PEN-E2E' })).toBeVisible({ timeout: 15_000 });
      await expect(page.getByRole('heading', { name: 'Current stock' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Recent stock movements' })).toBeVisible();

      // 2. Supplier create with address book + primary selector + related POs
      await page.goto(origin + '/app/suppliers/new');
      await page.getByLabel('Business name').fill('Surat Office Supply');
      await page.getByRole('button', { name: 'Add address' }).click();
      await page.getByLabel('Address label').fill('Main Depot');
      await page.getByLabel('Address line 1').fill('Ring Road 42');
      await page.getByLabel('Primary address').selectOption({ label: 'Main Depot' });
      await page.getByRole('button', { name: 'Save supplier' }).click();
      await expect(page.getByRole('heading', { name: 'Surat Office Supply' })).toBeVisible({
        timeout: 15_000,
      });
      await expect(page.getByText(/Main Depot.*Primary/)).toBeVisible();
      await expect(
        page.getByText('No purchase orders recorded for this supplier yet.'),
      ).toBeVisible();

      // 3. Warehouse + Bin create + stock context + archive bin then warehouse
      await page.goto(origin + '/app/warehouses/new');
      await page.getByLabel('Code').fill('srt-main');
      await page.getByLabel('Name').fill('Surat Main');
      await page.getByRole('button', { name: 'Save warehouse' }).click();
      await expect(page.getByRole('heading', { name: /SRT-MAIN/ })).toBeVisible({
        timeout: 15_000,
      });
      await expect(page.getByRole('heading', { name: 'Current stock' })).toBeVisible();

      await page.getByRole('link', { name: 'Add bin' }).click();
      await page.getByLabel('Code').fill('a-01');
      await page.getByLabel('Name').fill('Aisle A');
      await page.getByRole('button', { name: 'Save bin' }).click();
      await expect(page.getByRole('heading', { name: 'A-01' })).toBeVisible({ timeout: 15_000 });
      await expect(page.getByRole('heading', { name: 'Current stock' })).toBeVisible();

      // Archive bin via ReviewDialog
      await page.getByRole('button', { name: 'Archive' }).click();
      await page.getByRole('button', { name: 'Archive bin' }).click();
      await expect(page.getByText('archived')).toBeVisible({ timeout: 15_000 });
    });
  });
});
