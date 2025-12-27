const { test, expect } = require('@playwright/test');

test('user can navigate to venue details page', async ({ page }) => {
  await page.goto('/');

  await page.waitForSelector('a[href*="venue"]');

  await page.locator('a[href*="venue"]').first().click();

  await expect(
    page.getByRole('heading', { name: /venue details/i })
  ).toBeVisible();
});
