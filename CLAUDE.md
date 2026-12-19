# Playwright Framework & Migration Rules

## Exact Folder Structure
- **Project Root:** `package.json`, `package-lock.json`, `playwright.config.ts`, `tsconfig.json`, `.env`, `.env.example`, `.gitignore`, `README.md`
- **`.claude/agents/`:** `framework-architect.md`, `selenium-planner.md`, `playwright-writer.md`, `test-runner.md`, `playwright-healer.md`, `quality-reviewer.md`
- **`.claude/commands/`:** `migrate-module.md`
- **`specs/<module>.md`:** Approved test plans generated from legacy Selenium tests
- **`src/pages/`:** `BasePage.ts` and `<module>/<Name>Page.ts` (locators + actions only; ZERO `expect()` assertions)
- **`src/components/`:** Shared UI widgets (`Header.ts`, `Footer.ts`, modals, tables)
- **`src/fixtures/`:** `test-fixtures.ts` & `session.fixture.ts`
- **`src/helpers/`:** `apiHelper.ts`, `dataHelper.ts`, `fileHelper.ts`, `sessionHelper.ts`
- **`src/lib/`:** Core wrappers (`storage.ts`, `logger.ts`)
- **`src/utils/`:** `constants.ts`, `enums.ts`, `types.ts`, `envConfig.ts`
- **`src/data/`:** `<module>.json`, `users.json`
- **`tests/`:** `tests/e2e/<module>/`, `tests/api/<module>/`, `tests/visual/`, `tests/smoke/`
- **`scripts/`:** `global-setup.ts`, `global-teardown.ts`
- **`playwright/.auth/`:** Saved storage states (`admin.json`, `user.json`)

## Playwright Speed, Parallelism & Zero-Flake Mandate
1. **Parallel-Safe Isolation:** Every `test()` must run independently across parallel workers. Use `DataHelper.uniqueId()` or API-seeded fixtures per test so workers never collide.
2. **Direct Navigation + API Seeding:** Never click through menus or UI forms just to create prerequisites. Seed data via `apiHelper` and navigate directly with `page.goto('/path')`.
3. **Auth State Overrides:** Login, locked-out, and negative-auth specs MUST declare `test.use({ storageState: { cookies: [], origins: [] } })` so they never inherit a pre-authenticated session.
4. **State-Aware Helpers (No Shared Toggle Traps):** Never reuse one helper method across opposite UI end states (e.g., keep `addItemByName()` and `removeItemByName()` separate so each verifies its own expected state).
5. **Auto-Waiting & Web-First Assertions:**
   - Always use `await expect(locator).toBeVisible()`, `toHaveText()`, `toHaveValue()`, `toHaveURL()`.
   - NEVER use `expect(await locator.isVisible()).toBe(true)`.
   - NEVER use `page.waitForTimeout()` or `{ force: true }` clicks unless explicitly documented.
6. **Consolidate Same-Page Checks:** Combine multiple static field/label assertions on the same screen into one test using `await expect.soft(...)`.
7. **Path Aliases & Clean POM:** Always import via `@pages/*`, `@components/*`, `@fixtures/*`, `@helpers/*`, `@lib/*`, `@utils/*`, `@data/*`. Zero `expect()` calls inside `src/pages/` or `src/components/`.

## CI Hygiene & Supply-Chain Rules
1. **Pin Dependencies:** Always run `npm ci` in CI using the committed `package-lock.json`. Never use unpinned `@latest` packages in CI workflows.
2. **Explicit Viewport:** Always configure an explicit desktop `viewport` in `playwright.config.ts` so headless Linux runners match expected layouts.
3. **Artifact Retention:** Upload HTML reports with `if: always()` and traces/videos on `if: failure()`.
4. **Decouple Non-Deterministic Gates:** Keep fast deterministic UI smoke tests separate from external LLM/API eval workflows so provider rate limits never block UI PRs.