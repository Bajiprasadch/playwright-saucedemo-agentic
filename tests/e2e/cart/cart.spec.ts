import { test, expect } from '@playwright/test';
import { InventoryPage } from '@pages/InventoryPage';
import { CartPage } from '@pages/CartPage';
import cartData from '@data/cart.json';

test.describe('Cart State & Persistence @cart', () => {
  // Reuses pre-authenticated storageState -- zero UI logins
  test.beforeEach(async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.open();
  });

  // CART-01: Add single item updates badge to 1 and flips button text to Remove
  test('CART-01 add single item updates badge @smoke', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemByName(cartData.products.backpack);

    // Web-first assertions auto-retry until React updates the badge (fixes PR #2 flake!)
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(
      inventoryPage.getItemButton(cartData.products.backpack)
    ).toHaveText('Remove');
  });

  // CART-02: Add 2 items then remove 1 updates badge from 2 to 1
  test('CART-02 remove item updates badge @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemByName(cartData.products.backpack);
    await inventoryPage.addItemByName(cartData.products.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Uses separate removeItemByName() helper (state-aware!)
    await inventoryPage.removeItemByName(cartData.products.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  // CART-03: Added cart item persists across a full page reload
  test('CART-03 cart persists after reload @regression', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addItemByName(cartData.products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Reload browser page and verify persisted cart state
    await page.reload();
    await inventoryPage.openCart();
    await expect(cartPage.cartItemNames).toContainText([
      cartData.products.backpack,
    ]);
  });
});