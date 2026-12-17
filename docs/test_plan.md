# Test Plan: saucedemo.com

Written after testing, to record how the project was planned and run. Tester: one person (author of this repo).

## 1. Objective

Check that a customer can complete the shopping flow on saucedemo.com (login → browse products → cart → checkout → order complete), and that the site handles invalid input and unauthorised access correctly.

## 2. Scope

**In scope**

| Feature | What is checked |
| --- | --- |
| Login | Valid and invalid credentials, required fields, locked-out user, error messages |
| Authentication & session | Logout, and access to each page without logging in |
| Product | Product list and detail, sorting, adding and removing items |
| Cart | Cart contents and quantity, removing items, moving on to checkout |
| Checkout: Your Information | Required customer details and validation messages |
| Checkout: Overview | Order summary, price calculation, finishing or cancelling the order |
| Checkout: Complete | Order confirmation, cart cleared after the order, PDF order download |

**Out of scope**

- Header and footer (menu, cart icon from every page, social media links): planned, not done yet
- Browsers other than Chromium, and mobile viewports
- Performance (performance_glitch_user) and visual testing (visual_user)
- Security, accessibility and API testing

## 3. Approach

1. Write test cases before coding, with priority (P0–P2), positive/negative type and expected result.
2. Design techniques: equivalence partitioning, boundary value analysis, state transition, decision table, error guessing, checklist-based.
3. Automate every test case that gives a stable result with Playwright (JavaScript), Page Object Model.
4. Known bugs are kept as `test.fail()` with an annotation, so the suite stays green and shows when a bug changes.
5. Test cases with unstable results are skipped in automation and checked manually.
6. Run the suite on GitHub Actions on every push and pull request.

## 4. Environment and test data

| Item | Detail |
| --- | --- |
| Application | https://www.saucedemo.com (public demo site) |
| Browser | Chromium (Playwright "Desktop Chrome") |
| Local run | Windows laptop, browser window visible |
| CI run | GitHub Actions, ubuntu-latest, headless |
| Tool | Playwright Test 1.65, Node.js LTS |
| Users | standard_user (main flow), locked_out_user, problem_user, error_user; password secret_sauce |

## 5. Entry and exit criteria

**Entry:** site reachable · test cases for the page written and reviewed against the example sheet.

**Exit:**
- All in-scope test cases executed, except those skipped with a written reason
- All P0 test cases pass, or their failure is logged as a defect
- Every failing test case is linked to a defect in the defect report

## 6. Risks and how they were handled

| Risk | Handling |
| --- | --- |
| No requirement document | Expected results are based on standard_user behaviour or on how a typical shop works. Assumption-based defects are marked "Needs clarification". |
| Flaky result (TC-071, Back after Continue) | Skipped in automation, checked manually, cause still under investigation |
| Public demo site can change without notice | Most locators use `data-test` attributes and roles, which change less than layout |
| Login cookie expires after 10 minutes | Session saved once per run with `storageState` |

## 7. Deliverables

| Deliverable | Location |
| --- | --- |
| Test cases | docs/saucedemo_test_cases.xlsx (Sheet1) |
| Automated tests | src/tests |
| Defect report and test summary report | docs/saucedemo_defect_report.xlsx |
| Traceability matrix | docs/saucedemo_test_cases.xlsx (Sheet2) |
| CI results and HTML report | GitHub Actions |
