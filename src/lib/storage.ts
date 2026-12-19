import { Page } from '@playwright/test';

export class StorageLib {
  static async setLocalStorage(page: Page, key: string, value: string): Promise<void> {
    await page.evaluate(([k, v]) => window.localStorage.setItem(k, v), [key, value]);
  }

  static async getLocalStorage(page: Page, key: string): Promise<string | null> {
    return page.evaluate((k) => window.localStorage.getItem(k), key);
  }
}
