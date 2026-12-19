import { chromium, FullConfig } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use?.baseURL || process.env.BASE_URL;
  const username = process.env.USER_USERNAME;
  const password = process.env.USER_PASSWORD;

  if (!baseURL || !username || !password) {
    throw new Error(
      'Missing BASE_URL, USER_USERNAME, or USER_PASSWORD in environment / GitHub Secrets.'
    );
  }

  const authDir = path.resolve(__dirname, '../playwright/.auth');
  fs.mkdirSync(authDir, { recursive: true });

  // Launch headless Chromium once to create the reusable logged-in session
  const browser = await chromium.launch();
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();

  await page.goto('/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
  await page.waitForURL(/\/inventory\.html/);

  // Save authenticated state for all tests (skips UI login on every test!)
  await context.storageState({ path: path.join(authDir, 'user.json') });
  await context.storageState({ path: path.join(authDir, 'admin.json') });

  await browser.close();
}