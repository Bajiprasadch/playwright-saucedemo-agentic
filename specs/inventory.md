# Migration Plan: inventory (Source: SauceInventoryTest.java)

## 1. Playwright-Native Refactoring Strategy
- **Auth Reuse:** All 4 tests reuse pre-authenticated `storageState` (skips the 4 redundant UI logins from Selenium `loginAndOpenInventory()`).
- **Direct Navigation:** Each test jumps straight to `page.goto('/inventory.html')`.
- **Web-First Assertions:** Replace `getProductCount()` with `expect(inventoryPage.inventoryItems).toHaveCount(6)` and use Playwright locator text extraction for numeric price and name sorting checks.
- **Data Externalization:** Move expected count (`6`) and sort option values (`za`, `lohi`, `hilo`) into `src/data/inventory.json`.
- **Clean POM:** Keep ZERO `expect()` calls inside `src/pages/InventoryPage.ts`.

## 2. Test Case Mapping (4 Legacy Tests -> 4 Parallel-Safe Playwright Tests)
| ID | Legacy TestNG Method | Target Spec File | Precondition / Auth | Web-First Assertion(s) | Tags |
| :--- | :--- | :--- | :--- | :--- | :--- |
| INV-01 | `verifySixProductsDisplayed` | `tests/e2e/inventory/inventory.spec.ts` | Pre-auth `storageState` | `expect(inventoryPage.inventoryItems).toHaveCount(6)` | `@smoke` `@inventory` |
| INV-02 | `verifySortNameZToA` | `tests/e2e/inventory/inventory.spec.ts` | Pre-auth `storageState` | Select `za` -> names equal descending sorted copy | `@regression` `@inventory` |
| INV-03 | `verifySortPriceLowToHigh` | `tests/e2e/inventory/inventory.spec.ts` | Pre-auth `storageState` | Select `lohi` -> numeric prices equal ascending sorted copy | `@regression` `@inventory` |
| INV-04 | `verifySortPriceHighToLow` | `tests/e2e/inventory/inventory.spec.ts` | Pre-auth `storageState` | Select `hilo` -> numeric prices equal descending sorted copy | `@regression` `@inventory` |

## 3. Framework Additions Needed
- **Create:** `src/pages/InventoryPage.ts` (`inventoryItems`, `itemNames`, `itemPrices`, `sortDropdown`, `open()`, `sortByValue()`, `getProductNames()`, `getProductPrices()`)
- **Create:** `src/data/inventory.json` (`expectedProductCount: 6`, `sortOptions`)
- **Create:** `tests/e2e/inventory/inventory.spec.ts` (INV-01 to INV-04)
- **Zero raw selectors or hardcoded values in `.spec.ts` files.**