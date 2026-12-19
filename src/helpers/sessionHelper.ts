import { BrowserContext } from '@playwright/test';

export class SessionHelper {
  constructor(private readonly context: BrowserContext) {}

  async clearSession(): Promise<void> {
    await this.context.clearCookies();
  }
}
