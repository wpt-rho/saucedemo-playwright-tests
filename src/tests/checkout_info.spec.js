import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers, problemUsers } from "../test-data/users";

test.describe("CHECKOUT INFORMATION PAGE", () => {
  test.describe("Normal User", () => {

    test.beforeEach(async ({ loginPage, productPage, cartPage, checkoutInfoPage }) => {
      // await loginPage.goto();
      // await loginPage.login(validUsers[0].username, validUsers[0].password);
      await productPage.goto();
      await productPage.clickAddButton(0);
      await productPage.clickCart();
      await cartPage.checkout();
      await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-one\.html/);
    });

    test("TC-051: Form shows First Name, Last Name and Postal Code fields", async ({ checkoutInfoPage }) => {
      await expect(checkoutInfoPage.firstNameInput).toBeVisible();
      await expect(checkoutInfoPage.lastNameInput).toBeVisible();
      await expect(checkoutInfoPage.postalCodeInput).toBeVisible();
    });

    test("TC-052: Valid information continues to Checkout Overview", async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

      await checkoutInfoPage.clickContinue();
      await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-two\.html/);
    });

    test("TC-053: Empty First Name shows 'First Name is required'", async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo("", "Doe", "20000");

      await checkoutInfoPage.clickContinue();
      await expect(checkoutInfoPage.errorMessage).toBeVisible();
      await expect(checkoutInfoPage.errorMessage).toHaveText("Error: First Name is required");
    });

    test("TC-054: Empty Last Name shows 'Last Name is required'", async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo("John", "", "20000");

      await checkoutInfoPage.clickContinue();
      await expect(checkoutInfoPage.errorMessage).toBeVisible();
      await expect(checkoutInfoPage.errorMessage).toHaveText("Error: Last Name is required");
    });

    test("TC-055: Empty Postal Code shows 'Postal Code is required'", async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "");

      await checkoutInfoPage.clickContinue();
      await expect(checkoutInfoPage.errorMessage).toBeVisible();
      await expect(checkoutInfoPage.errorMessage).toHaveText("Error: Postal Code is required");
    });

    test("TC-056: All fields empty shows the First Name error first", async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo("", "", "");

      await checkoutInfoPage.clickContinue();
      await expect(checkoutInfoPage.errorMessage).toBeVisible();
      await expect(checkoutInfoPage.errorMessage).toHaveText("Error: First Name is required");
    });

    test.fail("TC-057: Fields with only spaces are not accepted",
      { annotation: { type: "bug", description: "Fields with only spaces are accepted and the form continues to Checkout Overview" } },
      async ({ checkoutInfoPage }) => {

        await checkoutInfoPage.fillCheckoutInfo(" ", " ", " ");

        await checkoutInfoPage.clickContinue();
        await expect(checkoutInfoPage.errorMessage).toBeVisible();
        await expect(checkoutInfoPage.errorMessage).toHaveText("Error: First Name is required");
      });

    test("TC-058: Error closes with X, and the form continues after fixing", async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo("", "Doe", "20000");
      await checkoutInfoPage.clickContinue();

      await expect(checkoutInfoPage.errorMessage).toHaveText("Error: First Name is required");
      await checkoutInfoPage.closeError();
      await expect(checkoutInfoPage.errorMessage).not.toBeVisible();

      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");
      await checkoutInfoPage.clickContinue();
      await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-two\.html/);
    });

    test("TC-059: Cancel returns to cart with items kept", async ({ checkoutInfoPage, cartPage }) => {
      await expect(checkoutInfoPage.cancelButton).toBeVisible();
      await checkoutInfoPage.clickCancel();
      await expect(checkoutInfoPage.page).toHaveURL(/cart\.html/);
      await expect(cartPage.productItems).toHaveCount(1);
    });

    test("TC-060: Form is cleared after page refresh", async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");
      await expect(checkoutInfoPage.firstNameInput).toHaveValue("John");
      await expect(checkoutInfoPage.lastNameInput).toHaveValue("Doe");
      await expect(checkoutInfoPage.postalCodeInput).toHaveValue("20000");
      await checkoutInfoPage.refresh();
      await expect(checkoutInfoPage.firstNameInput).toHaveValue("");
      await expect(checkoutInfoPage.lastNameInput).toHaveValue("");
      await expect(checkoutInfoPage.postalCodeInput).toHaveValue("");
    });

    test.fail("TC-061: Pressing Enter submits the form",
      { annotation: { type: "bug", description: "Pressing Enter does not submit the checkout form (Enter works on the login page, TC-010)" } },
      async ({ checkoutInfoPage }) => {
        await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");
        await checkoutInfoPage.pressEnter();
        await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-two\.html/);
      });
  });
  test.describe("Problem User", () => {
    test.use({ storageState: { cookies: [], origins: [] } })

    test.beforeEach(async ({ loginPage, productPage, cartPage, checkoutInfoPage }) => {
      await loginPage.goto();
      await loginPage.login(problemUsers[0].username, problemUsers[0].password);
      await productPage.clickAddButton(0);
      await productPage.clickCart();
      await cartPage.checkout();
      await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-one\.html/);
    });
    test.fail("TC-062: Problem User can continue to Checkout Overview",
      { annotation: { type: "bug", description: "problem_user: Last Name field does not keep the typed value, so the form cannot continue" } },
      async ({ checkoutInfoPage }) => {
        await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");
        await expect(checkoutInfoPage.firstNameInput).toHaveValue("John");
        await expect(checkoutInfoPage.lastNameInput).toHaveValue("Doe");
        await expect(checkoutInfoPage.postalCodeInput).toHaveValue("20000");
        await checkoutInfoPage.clickContinue();
        await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-two\.html/);
      });
  });
  test.describe("Error User", () => {
    test.use({ storageState: { cookies: [], origins: [] } })

    test.fail("TC-064: error_user: Last Name keeps typed value and form continues",
      { annotation: { type: "bug", description: "error_user: Last Name field does not keep the typed value; but can continue" } },
      async ({ loginPage, productPage, cartPage, checkoutInfoPage }) => {
        await loginPage.goto();
        await loginPage.login(problemUsers[1].username, problemUsers[1].password);
        await productPage.clickAddButton(0);
        await productPage.clickCart();
        await cartPage.checkout();
        await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

        await expect(checkoutInfoPage.lastNameInput).toHaveValue("Doe");

        await checkoutInfoPage.clickContinue();
        await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-two\.html/);
      });
  });

});