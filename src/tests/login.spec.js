import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers, invalidUsers } from "../test-data/users";

test.describe("LOGIN FUNCTION", () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test("TC-001: Input fields should display as the data that was filled", async ({ loginPage }) => {
    await loginPage.fillUserPassword("standard_user", "secret_sauce");

    expect(await loginPage.getUsername()).toBe("standard_user");
    expect(await loginPage.getPassword()).toBe("secret_sauce");
  });

  test("TC-002: Should show an error message if log in without a username", async ({ loginPage }) => {
    await loginPage.fillUserPassword("", "secret_sauce");
    await loginPage.clickLoginButton();

    const errorMessage = await loginPage.getErrorMessage();

    expect(errorMessage).toContain("is required");
    expect(loginPage.isValidUrl()).toBe(true);

  });

  test("TC-003: Should show an error message if log in without a password", async ({ loginPage }) => {
    await loginPage.fillUserPassword("standard_user", "");
    await loginPage.clickLoginButton();

    const errorMessage = await loginPage.getErrorMessage();

    expect(errorMessage).toContain("is required");
    expect(loginPage.isValidUrl()).toBe(true);

  });

  test("TC-004: Should show an error message if log in with both fields blank", async ({ loginPage }) => {
    await loginPage.fillUserPassword("", "");
    await loginPage.clickLoginButton();

    const errorMessage = await loginPage.getErrorMessage();

    expect(errorMessage).toContain("is required");
    expect(loginPage.isValidUrl()).toBe(true);

  });

  validUsers.forEach((user) => {
    test(`TC-005: Should log in successfully with valid credentials: ${user.username}`, async ({ loginPage }) => {
      await loginPage.fillUserPassword(user.username, user.password);
      await loginPage.clickLoginButton();

      expect(await loginPage.getErrorMessage()).not.toContain("is required");
      expect(loginPage.isValidUrl()).toBe(false);
    });
  });

  invalidUsers.forEach((user) => {
    test(`TC-006: Should fail to log in with invalid credentials: ${user.username}`, async ({ loginPage }) => {
      await loginPage.fillUserPassword(user.username, user.password);
      await loginPage.clickLoginButton();

      const errorMessage = await loginPage.getErrorMessage();

      expect(errorMessage).not.toBe("");
      expect(loginPage.isValidUrl()).toBe(true);
    });
  });
});