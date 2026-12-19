import { Page, Locator } from '@playwright/test';
import { Header } from '@components/Header';
import { Footer } from '@components/Footer';

export abstract class BasePage {
  readonly page: Page;
  readonly header: Header;
  readonly footer: Footer;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);
    this.footer = new Footer(page);
  }

  async goto(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async clickAndWaitForResponse(trigger: Locator, urlSubstring: string): Promise<void> {
    await Promise.all([
      this.page.waitForResponse((res) => res.url().includes(urlSubstring) && res.ok()),
      trigger.click(),
    ]);
  }
}
