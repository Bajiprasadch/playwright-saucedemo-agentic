import { test as base, Page } from '@playwright/test';
import path from 'path';
import { LoginPage } from '@pages/LoginPage';
import { ApiHelper } from '@helpers/apiHelper';

const ADMIN_AUTH = path.resolve(__dirname, '../../playwright/.auth/admin.json');
const USER_AUTH = path.resolve(__dirname, '../../playwright/.auth/user.json');
const BLOCKED_TRACKERS = /(google-analytics|googletagmanager|hotjar|intercom|segment|doubleclick)/i;

type FrameworkFixtures = {
  loginPage: LoginPage;
  adminPage: Page;
  userPage: Page;
  apiHelper: ApiHelper;
};

export const test = base.extend<FrameworkFixtures>({
  page: async ({ page }, use) => {
    await page.route(BLOCKED_TRACKERS, (route) => route.abort());
    await use(page);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  adminPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: ADMIN_AUTH });
    const page = await context.newPage();
    await page.route(BLOCKED_TRACKERS, (route) => route.abort());
    await use(page);
    await context.close();
  },

  userPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: USER_AUTH });
    const page = await context.newPage();
    await page.route(BLOCKED_TRACKERS, (route) => route.abort());
    await use(page);
    await context.close();
  },

  apiHelper: async ({ request }, use) => {
    await use(new ApiHelper(request));
  },
});

export { expect } from '@playwright/test';
