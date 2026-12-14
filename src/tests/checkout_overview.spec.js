import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers, problemUsers } from "../test-data/users";
import { allProducts, caseProductTest } from "../test-data/products";

test.describe("CHECKOUT OVERVIEW PAGE", () => {
  test.describe("Normal User", () => {

    test.beforeEach(async ({ loginPage, productPage }) => {
      // await loginPage.goto();
      // await loginPage.login(validUsers[0].username, validUsers[0].password);
      await productPage.goto();
    });

    test("TC-065: Finish to Checkout Complete page", async ({ checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
      await productPage.clickAddButton(0);
      await productPage.clickCart();
      await cartPage.checkout();
      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");
      await checkoutInfoPage.clickContinue();
      await expect(checkoutOverviewPage.page).toHaveURL(/checkout-step-two\.html/);
      await checkoutOverviewPage.clickFinish();

      await expect(checkoutOverviewPage.page).toHaveURL(/checkout-complete\.html/);
    });

    test.fail("TC-066: Item(s) in cart and Price Total calculate correctly in Checkout Overview - No item in the cart",
      { annotation: { type: "No requirement", description: "SauceDemo allows completion checkout without any products in the cart" } },
      async ({ checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
        await productPage.clickCart();
        await cartPage.checkout();
        await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

        await checkoutInfoPage.clickContinue();
        await expect(checkoutOverviewPage.page).toHaveURL(/checkout-step-two\.html/);

        await expect(checkoutOverviewPage.itemList).toHaveCount(0);
        await expect(checkoutOverviewPage.itemTotal).toContainText("$0")
        await expect(checkoutOverviewPage.tax).toContainText("$0.00")
        await expect(checkoutOverviewPage.total).toContainText("$0.00")

        await checkoutOverviewPage.clickFinish();
        await expect(checkoutOverviewPage.page).not.toHaveURL(/checkout-complete\.html/);
      });

    Object.entries(caseProductTest).forEach(([testCase, productIndices]) => {
      test(`TC-067: Item(s) in cart and Price Total calculate correctly in Checkout Overview - ${testCase}`, async ({ checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
        for (const index of productIndices.add) {
          await productPage.clickAddButton(index);
        }
        await productPage.clickCart();
        await cartPage.checkout();
        await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

        await checkoutInfoPage.clickContinue();
        await expect(checkoutOverviewPage.page).toHaveURL(/checkout-step-two\.html/);
        // chk product details in checkout overview page
        await expect(checkoutOverviewPage.itemList).toHaveCount(productIndices.add.length);
        await Promise.all(productIndices.add.map(async (index, i) => {
          const product = allProducts[index];
          const item = checkoutOverviewPage.itemList.nth(i);
          await expect(item.getByTestId("inventory-item-name")).toHaveText(product.name);
          await expect(item.getByTestId("inventory-item-price")).toHaveText(product.price);
          await expect(item.getByTestId("item-quantity")).toHaveText("1");
        }));

        // calculate total price
        await expect(checkoutOverviewPage.itemTotal).toContainText(productIndices.itemTotal);
        await expect(checkoutOverviewPage.tax).toContainText(productIndices.tax);
        await expect(checkoutOverviewPage.total).toContainText(productIndices.total);
      });
    });

    test("TC-068: Payment, Shipping and Price Total sections are shown", async ({ checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
      await productPage.clickAddButton(0);
      await productPage.clickCart();
      await cartPage.checkout();
      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

      await checkoutInfoPage.clickContinue();
      await expect(checkoutOverviewPage.itemTotal).toBeVisible();
      await expect(checkoutOverviewPage.tax).toBeVisible();
      await expect(checkoutOverviewPage.total).toBeVisible();
      await expect(checkoutOverviewPage.paymentInfo).toHaveText("SauceCard #31337");
      await expect(checkoutOverviewPage.shippingInfo).toHaveText("Free Pony Express Delivery!");
    });

    test("TC-069: Cancel go back to product list page and keep added items in the cart", async ({ checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
      await productPage.clickAddButton(0);
      await productPage.clickCart();
      await cartPage.checkout();
      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

      await checkoutInfoPage.clickContinue();
      await checkoutOverviewPage.clickCancel();
      await expect(productPage.page).toHaveURL(/inventory\.html/);
      await expect(productPage.cartBadge).toHaveText("1");
    });

    test("TC-070: Click product name to go to product detail page", async ({ checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
      await productPage.clickAddButton(0);
      await productPage.clickCart();
      await cartPage.checkout();
      await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

      await checkoutInfoPage.clickContinue();
      await checkoutOverviewPage.productName.click();
      await expect(productPage.page).toHaveURL(/inventory-item\.html\?id=4/);
      await expect(productPage.productRemoveButton).toBeVisible();
      await expect(productPage.productName).toHaveText(allProducts[0].name);
      await expect(productPage.productPrice).toHaveText(allProducts[0].price);
    });

    // Result is not consistent: browser sometimes restores the form on Back
    test.skip("TC-071: Click go back on browser, checkout information still there",
      { annotation: { type: "No requirement", description: "Input data should saved" } },
      async ({ checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
        await productPage.clickAddButton(0);
        await productPage.clickCart();
        await cartPage.checkout();
        await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");

        await checkoutInfoPage.clickContinue();
        await checkoutOverviewPage.page.goBack();
        await expect(checkoutInfoPage.page).toHaveURL(/checkout-step-one\.html/);
        await expect(checkoutInfoPage.firstNameInput).toHaveValue("John")
        await expect(checkoutInfoPage.lastNameInput).toHaveValue("Doe")
        await expect(checkoutInfoPage.postalCodeInput).toHaveValue("20000")
      });

    test.fail("TC-072: Cannot open Checkout Overview without entering information",
      { annotation: { type: "No requirement", description: "User should fill information before can access checkout overview" } },
      async ({ productPage, checkoutOverviewPage }) => {
        await productPage.clickAddButton(0);
        await checkoutOverviewPage.goOverview();
        await expect(checkoutOverviewPage.page).toHaveURL(/checkout-step-one\.html/)
      });
  });
  test.describe("Error User", () => {
    test.use({ storageState: { cookies: [], origins: [] } })

    test.fail("TC-073: error_user can press Finish to go Checkout Complete page",
      { annotation: { type: "bug", description: "error_user: clicking Finish does nothing, no error message; stays on checkout-step-two" } },
      async ({ loginPage, productPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
        await loginPage.goto();
        await loginPage.login(problemUsers[1].username, problemUsers[1].password);
        await productPage.clickAddButton(0);
        await productPage.clickCart();
        await cartPage.checkout();
        await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");
        await checkoutInfoPage.clickContinue();
        await checkoutOverviewPage.clickFinish();
        await expect(checkoutOverviewPage.page).toHaveURL(/checkout-complete\.html/)
      });

  });
});