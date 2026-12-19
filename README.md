# Playwright Framework

Modular Playwright + TypeScript automation framework with Claude Code subagents for Selenium → Playwright migration.

## Quick start
```bash
npm install
npx playwright install
cp .env.example .env   # fill in real values
npm test
```

## Scripts
| Command | Purpose |
|---|---|
| `npm test` | Run all projects |
| `npm run test:smoke` | Smoke suite |
| `npm run test:e2e` | E2E (Chromium) |
| `npm run test:api` | API tests |
| `npm run test:visual` | Visual regression |
| `npm run report` | Open HTML report |
| `npm run typecheck` | `tsc --noEmit` |

## Structure
See `CLAUDE.md` for the full folder conventions and migration rules. Migration agents live in `.claude/agents/`, and `/migrate-module` is in `.claude/commands/`.

## Running on GitHub Actions (no local Node needed)
1. Push this project to a GitHub repo.
2. Repo → Settings → Secrets and variables → Actions:
   - **Variables:** `BASE_URL`, `API_BASE_URL`, `AUTH_LOGIN_ENDPOINT`
   - **Secrets:** `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `USER_USERNAME`, `USER_PASSWORD`
3. Actions tab → **Playwright Tests** → **Run workflow** → pick a project.
4. When the run finishes, download the **playwright-report** artifact and open `index.html`.
