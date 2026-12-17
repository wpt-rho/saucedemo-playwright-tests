# SauceDemo Playwright Tests

[![Playwright Tests](https://github.com/wpt-rho/saucedemo-playwright-tests/actions/workflows/playwright.yml/badge.svg)](https://github.com/wpt-rho/saucedemo-playwright-tests/actions/workflows/playwright.yml)

End-to-end UI tests for [saucedemo.com](https://www.saucedemo.com), covering the whole shopping flow from login to order complete. Written with Playwright (JavaScript) using the Page Object Model, and run on GitHub Actions on every push.

## Results

| Test cases | Pass | Fail | Skipped | Defects found |
| --- | --- | --- | --- | --- |
| 80 | 67 | 12 | 1 | 9 |

- The 12 failing test cases are known bugs. They are marked with `test.fail()` and an annotation, so the suite stays green and turns red if a bug is fixed or behaves differently.
- The 12 failures come from 9 defects: test cases with the same suspected root cause are grouped into one defect.
- TC-071 is skipped: its result changes between runs (form data is sometimes kept after pressing Back, sometimes cleared), so it is checked manually.

## What is tested

| Page / area | Test cases | Defects |
| --- | --- | --- |
| Login | 12 | 0 |
| Authentication & session | 8 | 0 |
| Product | 18 | 1 |
| Cart | 14 | 2 |
| Checkout: Your Information | 13 | 4 |
| Checkout: Overview | 9 | 2 |
| Checkout: Complete | 6 | 0 |
| **Total** | **80** | **9** |

Test cases were designed with equivalence partitioning, boundary value analysis, state transition, decision table, error guessing and checklist-based testing. Each test case lists its priority (P0–P2), positive/negative type and technique.

## Defects found

| ID | Defect | Severity | Test cases |
| --- | --- | --- | --- |
| BUG-01 | problem_user: Last Name field does not keep the typed value, checkout cannot continue | High | TC-062 |
| BUG-02 | error_user: clicking Finish does nothing, order cannot be completed | High | TC-073 |
| BUG-03 | error_user: Last Name field does not keep the typed value, but checkout continues | Medium | TC-064 |
| BUG-04 | problem_user: every product shows the same image | Medium | TC-035 |
| BUG-05 | Fields with only spaces pass checkout form validation | Medium | TC-057 |
| BUG-06 | Checkout steps can be skipped by opening the page URL directly | Medium | TC-072, TC-080 |
| BUG-07 | Order can be completed with an empty cart | Low | TC-042, TC-066, TC-079 |
| BUG-08 | Cart items stay after logging out and logging in as another user | Low | TC-049 |
| BUG-09 | Pressing Enter does not submit the checkout form (it does on the login page) | Low | TC-061 |

SauceDemo has no requirement document. BUG-01 to BUG-04 and BUG-09 are judged against how the same feature works elsewhere (standard_user, or the login page). BUG-05 to BUG-08 are based on expected behaviour of a typical shop and would need confirmation from the product owner.

## Test documents

- [Test plan](docs/test_plan.md)
- Test cases and traceability matrix: docs/saucedemo_test_cases.xlsx
- Defect report and test summary report: docs/saucedemo_defect_report.xlsx

## Project structure

```
src/
  pages/                 # Page Objects: locators and actions for each page
    base.ts              # Custom fixtures that give each test its page objects
    login.page.js
    product.page.js
    cart.page.js
    checkout_info.page.js
    checkout_overview.page.js
    checkout_complete.page.js
    menu.page.js
  tests/                 # One spec file per page
    auth.setup.js        # Logs in once and saves the session (storageState)
    login.spec.js
    authentication.spec.js
    product.spec.js
    cart.spec.js
    checkout_info.spec.js
    checkout_overview.spec.js
    checkout_complete.spec.js
  test-data/             # Users and products used by the tests
  utils/                 # Helpers, including readpdf.js for checking the order PDF
playwright.config.js
.github/workflows/playwright.yml
```

## Techniques used

- **Page Object Model** with custom fixtures, so test files only describe what is tested.
- **Locators:** `getByRole` for buttons and links, `getByTestId` (`data-test`) for text and prices. 
- **Web-first assertions** (`toHaveText`, `toHaveURL`) that wait and retry, instead of reading values once.
- **Data-driven tests:** login cases and "open page without logging in" cases are generated from arrays.
- **Login once with `storageState`:** a setup project logs in and saves the session; tests that must start logged out use an empty state.
- **Download testing:** the "Generate PDF order" file is checked by name and its content is read with `pdf-parse`.
- **CI:** GitHub Actions runs headless on every push and pull request to `main`, can be started by hand, and uploads the HTML report as an artifact.

## How to run

Requires Node.js.

```bash
npm install
npx playwright install chromium

# run all tests (a browser window opens locally; CI runs headless)
npx playwright test

# run one page
npx playwright test src/tests/cart.spec.js

# open the HTML report with screenshots and traces
npx playwright show-report
```

## Not covered yet

- Header and footer (menu, cart icon from every page, social media links)
- Browsers other than Chromium

