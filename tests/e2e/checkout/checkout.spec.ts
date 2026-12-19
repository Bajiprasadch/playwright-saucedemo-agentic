import { test, expect } from '@playwright/test';
import { InventoryPage } from '@pages/InventoryPage';
import { CartPage } from '@pages/CartPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import checkoutData from '@data/checkout.json';

test.describe('Checkout E2E & Validation @checkout', () => {
  // Reuses pre-authenticated storageState -- adds 1 item and enters Checkout Step 1
  test.beforeEach(async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.open();
    await inventoryPage.addItemByName(checkoutData.product);
    await inventoryPage.openCart();
    await cartPage.clickCheckout();
  });

  // CHK-01: Complete end-to-end checkout shows order confirmation message
  test('CHK-01 completes end-to-end checkout @smoke', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCustomerInfo(
      checkoutData.customer.firstName,
      checkoutData.customer.lastName,
      checkoutData.customer.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    // Web-first auto-retrying assertion verifying confirmation header
    await expect(checkoutPage.completeHeader).toHaveText(
      checkoutData.messages.orderComplete
    );
  });

  // CHK-02: Missing First Name shows required error banner
  test('CHK-02 requires first name @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCustomerInfo(
      '',
      checkoutData.customer.lastName,
      checkoutData.customer.postalCode
    );
    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorBanner).toBeVisible();
    await expect(checkoutPage.errorBanner).toHaveText(
      checkoutData.messages.firstNameRequired
    );
  });

  // CHK-03: Missing Postal Code shows required error banner
  test('CHK-03 requires postal code @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCustomerInfo(
      checkoutData.customer.firstName,
      checkoutData.customer.lastName,
      ''
    );
    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorBanner).toBeVisible();
    await expect(checkoutPage.errorBanner).toHaveText(
      checkoutData.messages.postalCodeRequired
    );
  });

  // CHK-04: Cancel checkout returns to cart without clearing the item
  test('CHK-04 cancel checkout keeps cart item @regression', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    const cartPage = new CartPage(page);

    await checkoutPage.clickCancel();
    await expect(cartPage.cartItemNames).toContainText([checkoutData.product]);
  });
});