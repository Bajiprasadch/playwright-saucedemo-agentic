---
description: Runs the gated Selenium-to-Playwright migration pipeline (Plan -> Review -> Write -> Review -> Run -> Heal -> Review) for a module.
argument-hint: <module-name> <path-to-legacy-selenium-module>
---
Execute the gated Selenium-to-Playwright migration pipeline for module `$1` using legacy source `$2` while strictly enforcing `CLAUDE.md`.

### Phase 1: Plan & Gate Review (Offline - Fast)
1. Invoke `selenium-planner` to analyze `$2` offline and save `specs/$1.md`.
2. Invoke `quality-reviewer` with `STAGE=plan` to audit `specs/$1.md` against `$2`. Loop until `PASS`.
3. **HUMAN CHECKPOINT:** Pause, summarize `specs/$1.md`, and wait for user approval before Phase 2.

### Phase 2: Implement & Gate Review (Playwright-Native Refactoring)
4. Invoke `playwright-writer` to implement `specs/$1.md` using API preconditions, direct navigation, `expect.soft()` consolidations, and web-first assertions.
5. Invoke `quality-reviewer` with `STAGE=code`. Loop until `PASS`.

### Phase 3: Parallel Execution, Heal & Final Gate Review
6. Invoke `test-runner` on module `$1`.
7. If failures occur, run `playwright-healer` (max 3 attempts) -> `quality-reviewer` with `STAGE=fix` until `PASS`, then re-run `test-runner`.
