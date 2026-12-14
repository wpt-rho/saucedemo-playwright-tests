import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers, invalidUsers, caseUserTest } from "../test-data/users";

test.use({ storageState: { cookies: [], origins: [] } })

test.describe("LOGIN FUNCTION", () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  Object.entries(caseUserTest).forEach(([testCase, { id, username, password, loginUrl, expectedErrorMessage }]) => {
    test(`${id}: ${testCase}`, async ({ loginPage }) => {
      await loginPage.fillUserPassword(username, password);
      await loginPage.clickLoginButton();

      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain(expectedErrorMessage);
      await expect(loginPage.page).toHaveURL(loginUrl ? /saucedemo\.com\/?$/ : /inventory\.html/);
    });
  });

  test("TC-010: press enter instead of click Login button", async ({ loginPage }) => {  //already fix tc number
    await loginPage.fillUserPassword(validUsers[0].username, validUsers[0].password);
    await loginPage.pressEnter();

    await expect(loginPage.page).toHaveURL(/inventory\.html/);
  });
  test("TC-011: click X to close error message", async ({ loginPage }) => {  //already fix tc number
    await loginPage.fillUserPassword("", "");
    await loginPage.clickLoginButton();
    await loginPage.clickXIcon();

    await expect(loginPage.errorMessage).toBeHidden();
  });

  test("TC-012: Password is masked", async ({ loginPage }) => {  //already fix tc number
    await loginPage.fillUserPassword("", validUsers[0].password);
    await expect(loginPage.passwordInput).toHaveAttribute("type", "password");

  });

});