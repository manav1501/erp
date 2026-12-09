import { expect, test } from '@playwright/test';
import { withOwnerBrowser } from '../../backend/tests/support/ownerBrowser.js';

test.use({
  viewport: { width: 320, height: 800 },
  forcedColors: 'active',
  reducedMotion: 'reduce',
  trace: 'off',
  screenshot: 'off',
  video: 'off',
});

test('keeps keyboard navigation, focus restoration, and reflow usable at 320px', async ({
  page,
}) => {
  await withOwnerBrowser(async ({ origin, email, password }) => {
    await page.goto(origin + '/login?returnTo=%2Fapp%2Fsettings');
    const emailInput = page.getByLabel('Email');
    const passwordInput = page.getByLabel('Password');
    await emailInput.focus();
    await page.keyboard.type(email);
    await page.keyboard.press('Tab');
    await expect(passwordInput).toBeFocused();
    await page.keyboard.type(password);
    await page.keyboard.press('Tab');
    const submit = page.getByRole('button', { name: 'Sign in' });
    await expect(submit).toBeFocused();
    await expect(submit).toBeEnabled();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );

    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    await menu.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: 'Workspace menu' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();

    const timezone = page.getByRole('combobox', { name: 'Timezone' });
    await timezone.focus();
    await timezone.fill('tokyo');
    await expect(page.getByRole('option', { name: 'Asia/Tokyo' })).toBeVisible();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByText('Selected Asia/Tokyo')).toBeVisible();
    const currency = page.getByRole('combobox', { name: 'Base currency' });
    await currency.selectOption('JPY');
    const save = page.getByRole('button', { name: 'Save workspace' });
    await save.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Review base currency change' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Back to editing' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(save).toBeFocused();
    await expect(save).toHaveCSS('outline-style', 'solid');
  });
});
