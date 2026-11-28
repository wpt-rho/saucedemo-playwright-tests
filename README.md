# SauceDemo Playwright Tests

Automated UI tests for the login page of [saucedemo.com](https://www.saucedemo.com), written with Playwright (JavaScript).

## What is tested

| ID | Test case | Expected result |
| --- | --- | --- |
| TC-001 | Fill username and password | Both fields show the typed values |
| TC-002 | Log in without a username | Error message "is required", stay on login page |
| TC-003 | Log in without a password | Error message "is required", stay on login page |
| TC-004 | Log in with both fields blank | Error message "is required", stay on login page |
| TC-005 | Log in with valid users (`standard_user`, `performance_glitch_user`, `visual_user`) | Login succeeds, leaves the login page |
| TC-006 | Log in with invalid users (`locked_out_user`, wrong username/password) | Error message shown, stay on login page |

TC-005 and TC-006 run once per user, using the data in `src/test-data/users.js`.

## Project structure

```
src/
  pages/
    base.ts          # Playwright fixture that provides loginPage to each test
    login.page.js    # Page Object for the login page (locators + actions)
  test-data/
    users.js         # Valid and invalid test users
  tests/
    login.spec.js    # Login test cases
  utils/
    index.js         # Helper functions
playwright.config.js
```

The tests use the Page Object Model: locators and actions live in `login.page.js`, so the test files only describe what is being tested.

## How to run

Requires Node.js.

```bash
npm install
npx playwright install chromium

# run all tests (a browser window opens while the tests run)
npx playwright test

# run only the login tests
npx playwright test src/tests/login.spec.js

# open the HTML report with screenshots and traces
npx playwright show-report
```
