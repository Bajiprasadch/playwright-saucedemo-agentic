# Migration Plan: cart (Source: SauceCartTest.java)

## 1. Playwright-Native Refactoring Strategy
- **Auth Reuse:** All 3 tests reuse pre-authenticated `storageState` and jump directly to `/inventory.html` (zero UI logins).
- **Separate State-Aware Helpers:** Explicitly keep `addItemByName()` and `removeItemByName()` separate in `InventoryPage.ts` (never share one toggle helper across opposite end states).
- **Web-First Assertions (Zero Badge Races):** Replace Selenium `driver.findElements(cartBadge)` (which caused the `expected [1] but found [0]` flake in PR #2) with `await expect(inventoryPage.cartBadge).toHaveText('1')`.
- **Reload Persistence:** Use `page.reload()` and verify cart contents persist cleanly in `CartPage`.
- **Data Externalization:** Store product names (`Sauce Labs Backpack`, `Sauce Labs Bike Light`) in `src/data/cart.json`.

## 2. Test Case Mapping (3 Legacy Tests -> 3 Parallel-Safe Playwright Tests)
| ID | Legacy TestNG Method | Target Spec File | Precondition / Auth | Web-First Assertion(s) | Tags |
| :--- | :--- | :--- | :--- | :--- | :--- |
| CART-01 | `verifyAddSingleItemUpdatesBadge` | `tests/e2e/cart/cart.spec.ts` | Pre-auth `storageState` | `expect(cartBadge).toHaveText('1')` + button text `Remove` | `@smoke` `@cart` |
| CART-02 | `verifyRemoveItemUpdatesBadge` | `tests/e2e/cart/cart.spec.ts` | Pre-auth `storageState` | Badge `2` -> remove Bike Light -> badge `1` | `@regression` `@cart` |
| CART-03 | `verifyCartPersistsAfterReload` | `tests/e2e/cart/cart.spec.ts` | Pre-auth `storageState` | `page.reload()` -> open cart -> `Backpack` visible | `@regression` `@cart` |

## 3. Framework Additions Needed
- **Update:** `src/pages/InventoryPage.ts` (`cartBadge`, `cartLink`, `addItemByName()`, `removeItemByName()`, `getItemButton()`, `openCart()`)
- **Create:** `src/pages/CartPage.ts` (`cartItemNames`, `checkoutButton`, `clickCheckout()`)
- **Create:** `src/data/cart.json` (product names)
- **Create:** `tests/e2e/cart/cart.spec.ts` (CART-01 to CART-03)