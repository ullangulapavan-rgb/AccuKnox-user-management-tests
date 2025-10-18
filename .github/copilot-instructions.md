# Copilot instructions for WebTesting

This repository contains Playwright end-to-end tests using a simple Page Object pattern under `Classes/` and test suites in `tests/`.

Quick orientation
- Tests: `tests/*.spec.js` (entry points). Example: `tests/Tests.spec.js` constructs page objects and performs flows like login, create/search/delete user.
- Page objects: `Classes/*.js` (LoginPage, NewUser, SearchUser, UpdateUser, DeleteUser, ValidateUser). These are small wrappers around Playwright `page` and locators.
- Config: `playwright.config.js` sets `testDir: './tests'`, reporter: `html`, and cross-browser `projects`. Use Playwright test runner (devDependency `@playwright/test`).

What to change and how
- When updating behavior, modify or add methods in `Classes/*` and call them from `tests/*.spec.js`. Keep page-object methods focused (navigation, fill/click, simple assertions).
- Use the existing pattern: constructors accept a Playwright `page` and set `this.locator = page.locator('selector')`. Example: `new LoginPage(page)` then `await loginPage.login('Admin','admin123')` in tests.

Developer workflows (commands you can run locally)
- Install dev deps (if needed): `npm install` (project uses npm + `@playwright/test`).
- Run tests: use Playwright test runner from this repo root. Typical command:

```powershell
npx playwright test
```

- Generate HTML report after run (reporter already configured). Open `playwright-report/index.html` after tests complete.

Repository conventions and patterns
- Module type: package.json declares "type": "module" — use ES module `import`/`export` syntax across `tests` and `Classes`.
- Minimal scripts: package.json currently contains no scripts; prefer direct `npx playwright` commands or add scripts if needed.
- No environment variable config is present by default. `playwright.config.js` contains commented-out dotenv/webServer snippets — if adding env-specific behavior, follow that pattern.

Testing and assertions
- Tests use `@playwright/test` `test` and `expect` functions (see `tests/Tests.spec.js`). Follow that style for new tests.
- Use `page.title()` or `expect(page).toHaveTitle(...)` for simple page checks as shown.

Files to reference when coding
- `playwright.config.js` — test runner, retries, reporter, and projects.
- `Classes/LoginPage.js` — canonical page-object example (constructor, locators, goto, login).
- `tests/Tests.spec.js` — canonical test flow (create/search/delete user) showing how page objects are used.

Integration and external dependencies
- Only external dependency in devDependencies is `@playwright/test` (v1.56.0) and `@types/node`. No other services. Network calls go to the target app under test (example URL in `LoginPage.goto`).

Edge-cases and agent constraints
- Keep edits compatible with ES modules. Don't switch to CommonJS.
- Do not add global test runners or frameworks — stick with Playwright test runner.
- When changing selectors, prefer stable attributes (name, data-testid) over fragile CSS/XPath.

Examples of actionable edits
- Add a new method to `Classes/SearchUser.js` that returns a boolean when a result row exists; adapt `tests/*.spec.js` to await and assert that boolean.
- If adding CI scripts, update `package.json` scripts and keep `playwright.config.js` CI-related env checks (forbidOnly/retries/workers).

If anything in this file is unclear or you expected other conventions (CI, npm scripts, env files), tell me which part and I'll expand or merge with existing docs.
