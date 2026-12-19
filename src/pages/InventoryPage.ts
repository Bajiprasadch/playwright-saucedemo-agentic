import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async sortByValue(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(value);
  }

  async getProductNames(): Promise<string[]> {
    const texts = await this.itemNames.allTextContents();
    return texts.map((text) => text.trim());
  }

  async getProductPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((text) => parseFloat(text.replace('$', '').trim()));
  }

  getItemButton(productName: string): Locator {
    const card = this.page.locator('[data-test="inventory-item"]', {
      hasText: productName,
    });
    return card.getByRole('button');
  }

  async addItemByName(productName: string): Promise<void> {
    const card = this.page.locator('[data-test="inventory-item"]', {
      hasText: productName,
    });
    await card.getByRole('button', { name: /Add to cart/i }).click();
  }

  async removeItemByName(productName: string): Promise<void> {
    const card = this.page.locator('[data-test="inventory-item"]', {
      hasText: productName,
    });
    await card.getByRole('button', { name: /Remove/i }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}