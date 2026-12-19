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
    this.inventoryItems = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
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

  // Matches ONLY the action button (never the image/title links with role="button")
  getItemButton(productName: string): Locator {
    const card = this.inventoryItems.filter({ hasText: productName });
    return card.getByRole('button', { name: /Add to cart|Remove/i });
  }

  async addItemByName(productName: string): Promise<void> {
    const card = this.inventoryItems.filter({ hasText: productName });
    await card.getByRole('button', { name: /Add to cart/i }).click();
  }

  async removeItemByName(productName: string): Promise<void> {
    const card = this.inventoryItems.filter({ hasText: productName });
    await card.getByRole('button', { name: /Remove/i }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}