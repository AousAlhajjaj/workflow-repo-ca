const { test, expect } = require('@playwright/test');

test('User sees an error message with invalid credentials', async ({ page }) => {
  await page.goto('/login');

  await page.fill('input[name="email"]', 'invalid@example.com');
  await page.fill('input[name="password"]', 'short');

  await page.click('button:has-text("Login")');

  await expect(
    page.locator(
      'text=Please enter a noroff.no or stud.noroff.no email address.'
    )
  ).toBeVisible();
});
