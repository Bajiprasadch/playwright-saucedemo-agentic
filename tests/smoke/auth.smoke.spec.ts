// Import base test and expect directly from Playwright (keeps this file independent of custom fixture names)
import { test, expect } from '@playwright/test';
// Import Page Object and shared Header component using path aliases from tsconfig.json
import { LoginPage } from '@pages/LoginPage';
import { Header } from '@components/Header';
// Import externalized user profiles (never hardcode passwords inside tests)
import users from '@data/users.json';

test.describe('Auth Smoke @smoke @auth', () => {
  // AUTH-01: Must start logged out so we actually test the login form
  test.describe('Unauthenticated', () => {
    // Override global storageState with an empty session for this block only
    test.use({ storageState: { cookies: [], origins: [] } });

    test('AUTH-01 valid login lands on inventory page', async ({ page }) => {
      // Instantiate LoginPage with Playwright's isolated browser page
      const loginPage = new LoginPage(page);
      // Go directly to '/' (resolved against baseURL in playwright.config.ts)
      await loginPage.open();
      // Submit standard user credentials from src/data/users.json
      await loginPage.loginWith(users.standard.username, users.standard.password);

      // Web-first auto-retrying assertion verifying redirect URL
      await expect(page).toHaveURL(/\/inventory\.html/);
      // Soft-assert the Products heading on the same page
      await expect.soft(page.locator('[data-test="title"]')).toHaveText('Products');
    });
  });

  // AUTH-04: Reuses pre-authenticated storageState (skips UI login completely!)
  test('AUTH-04 logout via burger menu returns to login page', async ({ page }) => {
    // Navigate straight to inventory as an already logged-in user
    await page.goto('/inventory.html');
    // Instantiate shared Header component and LoginPage
    const header = new Header(page);
    const loginPage = new LoginPage(page);

    // Click burger menu -> Logout
    await header.logout();

    // Web-first assertions verifying session cleared and login form is back
    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});