# Migration Plan: checkout (Source: SauceCheckoutTest.java)

## 1. Playwright-Native Refactoring Strategy
- **Auth Reuse:** All 4 tests reuse pre-authenticated `storageState` (zero UI logins).
- **Direct Precondition Setup:** Each test navigates directly to `/inventory.html`, adds 1 item via `InventoryPage.addItemByName()`, opens cart, and enters Checkout Step 1.
- **Web-First Assertions:** Replace `getCompleteHeader()` and `getErrorMessage()` string getters with auto-retrying `expect(locator).toHaveText(...)` and `expect(page).toHaveURL(...)`.
- **Data Externalization:** Store customer info (`Baji`, `QE`, `500081`), product name, and expected confirmation/error messages in `src/data/checkout.json`.
- **Clean POM:** Keep ZERO `expect()` calls inside `src/pages/CheckoutPage.ts`.

## 2. Test Case Mapping (4 Legacy Tests -> 4 Parallel-Safe Playwright Tests)
| ID | Legacy TestNG Method | Target Spec File | Precondition / Auth | Web-First Assertion(s) | Tags |
| :--- | :--- | :--- | :--- | :--- | :--- |
| CHK-01 | `verifyCompleteCheckout` | `tests/e2e/checkout/checkout.spec.ts` | Pre-auth `storageState` | `expect(completeHeader).toHaveText('Thank you for your order!')` | `@smoke` `@checkout` |
| CHK-02 | `verifyMissingFirstNameError` | `tests/e2e/checkout/checkout.spec.ts` | Pre-auth `storageState` | `expect(errorBanner).toHaveText('Error: First Name is required')` | `@regression` `@checkout` |
| CHK-03 | `verifyMissingPostalCodeError` | `tests/e2e/checkout/checkout.spec.ts` | Pre-auth `storageState` | `expect(errorBanner).toHaveText('Error: Postal Code is required')` | `@regression` `@checkout` |
| CHK-04 | `verifyCancelCheckoutKeepsCart` | `tests/e2e/checkout/checkout.spec.ts` | Pre-auth `storageState` | Click Cancel -> `expect(cartItemNames).toContainText([backpack])` | `@regression` `@checkout` |

## 3. Framework Additions Needed
- **Create:** `src/pages/CheckoutPage.ts` (`firstNameInput`, `lastNameInput`, `postalCodeInput`, `continueButton`, `cancelButton`, `finishButton`, `completeHeader`, `errorBanner`, `fillCustomerInfo()`, `clickContinue()`, `clickCancel()`, `clickFinish()`)
- **Create:** `src/data/checkout.json` (product, customer info, messages)
- **Create:** `tests/e2e/checkout/checkout.spec.ts` (CHK-01 to CHK-04)