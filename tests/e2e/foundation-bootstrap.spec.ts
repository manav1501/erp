import { expect, test } from '@playwright/test';

test.use({ trace: 'off', screenshot: 'off', video: 'off' });
test.describe('current public bootstrap and illustrative panels', () => {
  test('loads the landing without private reads and preserves narrow/desktop layout', async ({
    page,
    browser,
  }, info) => {
    const operational: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname.startsWith('/api/'))
        operational.push(request.method() + ' ' + new URL(request.url()).pathname);
    });
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Know what is on hand, committed and ready to ship.' }),
    ).toBeVisible();
    await expect(
      page.getByText('Illustrative placeholder — not an application capture', { exact: true }),
    ).toHaveCount(3);
    await expect(page.getByRole('img')).toHaveCount(3);
    for (const [width, height] of [
      [320, 800],
      [390, 844],
      [768, 1024],
      [1024, 768],
      [1440, 900],
    ]) {
      await page.setViewportSize({ width: width!, height: height! });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      ).toBe(true);
      for (const image of await page.getByRole('img').all()) {
        const bounds = await image.boundingBox();
        expect(bounds?.width).toBeGreaterThan(0);
        expect(bounds?.height).toBeGreaterThan(0);
        expect(await image.getAttribute('aria-labelledby')).toBeTruthy();
      }
    }
    expect(operational).toEqual([]);
    console.log(
      'P14 browser context',
      JSON.stringify({
        project: info.project.name,
        browserVersion: browser.version(),
        platform: process.platform,
        arch: process.arch,
        viewport: page.viewportSize(),
        ...(await page.evaluate(() => ({
          dpr: devicePixelRatio,
          locale: navigator.language,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }))),
      }),
    );
  });
});
