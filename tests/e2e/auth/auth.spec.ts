import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import users from '@data/users.json';
import authData from '@data/auth.json';

// Both negative auth tests MUST start cleanly logged out
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Auth Negative Cases @regression @auth', () => {
  // AUTH-02: Locked-out user sees locked-out error banner
  test('AUTH-02 locked-out user sees error banner', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.loginWith(users.lockedOut.username, users.lockedOut.password);

    // Auto-retrying visibility and exact text assertions
    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(authData.errors.lockedOut);
  });

  // AUTH-03: Invalid password shows mismatch error banner
  test('AUTH-03 invalid password shows error banner', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.loginWith(users.invalidPassword.username, users.invalidPassword.password);

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toHaveText(authData.errors.invalidCredentials);
  });
});