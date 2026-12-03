# SauceDemo Playwright Tests

Automated UI tests for the login page of [saucedemo.com](https://www.saucedemo.com), written with Playwright (JavaScript).

## What is tested

| ID | Test case | Expected result |
| --- | --- | --- |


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
