import { test, expect } from '@playwright/test';
import { InventoryPage } from '@pages/InventoryPage';
import inventoryData from '@data/inventory.json';

test.describe('Inventory & Sorting @inventory', () => {
  // Reuses pre-authenticated storageState -- skips UI login on every test!
  test.beforeEach(async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.open();
  });

  // INV-01: Verify all 6 products render on the inventory page
  test('INV-01 displays all 6 products @smoke', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.inventoryItems).toHaveCount(
      inventoryData.expectedProductCount
    );
  });

  // INV-02: Sort Z to A orders product names descending
  test('INV-02 sorts product names Z to A @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortByValue(
      inventoryData.sortOptions.nameDesc as 'za'
    );

    const actual = await inventoryPage.getProductNames();
    const expected = [...actual].sort((a, b) => b.localeCompare(a));

    expect(actual).toEqual(expected);
  });

  // INV-03: Sort Price (low to high) orders numeric prices ascending
  test('INV-03 sorts prices low to high @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortByValue(
      inventoryData.sortOptions.priceLowToHigh as 'lohi'
    );

    const actual = await inventoryPage.getProductPrices();
    const expected = [...actual].sort((a, b) => a - b);

    expect(actual).toEqual(expected);
  });

  // INV-04: Sort Price (high to low) orders numeric prices descending
  test('INV-04 sorts prices high to low @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortByValue(
      inventoryData.sortOptions.priceHighToLow as 'hilo'
    );

    const actual = await inventoryPage.getProductPrices();
    const expected = [...actual].sort((a, b) => b - a);

    expect(actual).toEqual(expected);
  });
});