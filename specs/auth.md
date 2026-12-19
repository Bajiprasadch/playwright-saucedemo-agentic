# Migration Plan: `auth` (Source: `SauceAuthTest.java`)

## 1. Playwright-Native Refactoring Strategy
- **Auth State Override:** All login/negative-auth tests run with `test.use({ storageState: { cookies: [], origins: [] } })` so they start cleanly logged out.
- **Direct Navigation:** Replace `loginPage.open()` + `BaseTest.setUp()` double navigation (`baseUrl` then `sauceUrl`) with a single `page.goto('/')` using `baseURL` from `playwright.config.ts`.
- **Web-First Assertions:** Replace `getCurrentUrl().contains()`, `getErrorMessage()`, and `isLoginButtonVisible()` with auto-retrying `expect(page).toHaveURL()`, `expect(locator).toHaveText()`, and `expect(locator).toBeVisible()`.
- **Data Externalization:** Move hardcoded usernames, passwords, and expected error banners into `src/data/users.json` and `src/data/auth.json`.
- **No `expect()` in Page Objects / Components:** Put logout controls inside `@components/Header.ts` (shared burger menu) and login actions/locators inside `@pages/LoginPage.ts`.

## 2. Test Case Mapping (4 Legacy Tests → 4 Parallel-Safe Playwright Tests)
| ID | Legacy TestNG Method | Target Spec File | Precondition / Auth | Web-First Assertion(s) | Tags |
| :--- | :--- | :--- | :--- | :--- | :--- |
| AUTH-01 | `verifyValidLogin` | `tests/smoke/auth.smoke.spec.ts` | Empty `storageState` | `expect(page).toHaveURL(/\/inventory\.html/)` + inventory title visible | `@smoke` `@auth` |
| AUTH-02 | `verifyLockedOutUserError` | `tests/e2e/auth/auth.spec.ts` | Empty `storageState` | `expect(loginPage.errorBanner).toHaveText(lockedOutError)` | `@regression` `@auth` |
| AUTH-03 | `verifyInvalidPasswordError` | `tests/e2e/auth/auth.spec.ts` | Empty `storageState` | `expect(loginPage.errorBanner).toHaveText(invalidCredsError)` | `@regression` `@auth` |
| AUTH-04 | `verifyLogout` | `tests/smoke/auth.smoke.spec.ts` | Pre-authenticated `storageState` (no UI login!) | Open burger menu via `header.logout()` -> `expect(loginPage.loginButton).toBeVisible()` + URL `/` | `@smoke` `@auth` |

## 3. Framework Additions Needed
- **Verify/Update:** `src/pages/LoginPage.ts` (`usernameInput`, `passwordInput`, `loginButton`, `errorBanner`, `loginWith(user, pass)`)
- **Verify/Update:** `src/components/Header.ts` (`burgerMenuBtn`, `logoutLink`, `logout()`)
- **Add/Update:** `src/data/auth.json` (expected error messages) + `src/data/users.json` (`standard`, `lockedOut`, `invalidPassword`)
- **Zero raw selectors or hardcoded strings in `.spec.ts` files.**