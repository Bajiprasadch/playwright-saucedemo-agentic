import { Page, Locator } from '@playwright/test';

export class Footer {
  readonly page: Page;
  readonly container: Locator;

  constructor(page: Page) {
    this.page = page;
    this.container = page.getByRole('contentinfo');
  }
}
