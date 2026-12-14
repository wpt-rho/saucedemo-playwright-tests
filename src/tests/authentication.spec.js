import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers } from "../test-data/users";

test.use({ storageState: { cookies: [], origins: [] } })

const LOGIN_URL = /saucedemo\.com\/?$/;
const notLoggedInError = (path) => `Epic sadface: You can only access '${path}' when you are logged in.`;

test.describe("AUTHENTICATION & SESSION", () => {

  test.describe("Access page without logging in", () => {
    const protectedPages = [
      { id: "TC-014", name: "inventory", path: "/inventory.html" },
      { id: "TC-050", name: "cart", path: "/cart.html" },
      { id: "TC-063", name: "checkout information", path: "/checkout-step-one.html" },
      { id: "TC-074", name: "checkout overview", path: "/checkout-step-two.html" },
      { id: "TC-081", name: "checkout complete", path: "/checkout-complete.html" },
    ];

    protectedPages.forEach(({ id, name, path }) => {
      test(`${id}: Access ${name} page without logging in`, async ({ loginPage }) => {
        await loginPage.page.goto(loginPage.baseURL + path);

        await expect(loginPage.page).toHaveURL(LOGIN_URL);
        await expect(loginPage.errorMessage).toHaveText(notLoggedInError(path));
      });
    });
  });

  test.describe("Log out", () => {
    test.beforeEach(async ({ loginPage, menuPage }) => {
      await loginPage.goto();
      await loginPage.login(validUsers[0].username, validUsers[0].password);
      await expect(loginPage.page).toHaveURL(/inventory\.html/);
      await menuPage.clickMenu();
      await menuPage.clickLogoutButton();
    });

    test("TC-013: Log out successfully", async ({ loginPage }) => {
      await expect(loginPage.page).toHaveURL(LOGIN_URL);
      await expect(loginPage.usernameInput).toHaveValue("");
      await expect(loginPage.passwordInput).toHaveValue("");
    });

    test("TC-015: Log out, then press Back", async ({ loginPage }) => {
      await loginPage.page.goBack();

      await expect(loginPage.page).toHaveURL(LOGIN_URL);
      await expect(loginPage.errorMessage).toHaveText(notLoggedInError("/inventory.html"));
    });

    test("TC-016: Log out, then access inventory page directly", async ({ loginPage }) => {
      await loginPage.page.goto(loginPage.baseURL + "/inventory.html");

      await expect(loginPage.page).toHaveURL(LOGIN_URL);
      await expect(loginPage.errorMessage).toHaveText(notLoggedInError("/inventory.html"));
    });
  });

});
