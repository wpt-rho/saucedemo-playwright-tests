import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers } from "../test-data/users";
import { readPDFText } from "../utils/readpdf";

test.describe("CHECKOUT COMPLETE PAGE", () => {

  test.beforeEach(async ({ loginPage, checkoutInfoPage, productPage, cartPage, checkoutOverviewPage }) => {
    // await loginPage.goto();
    // await loginPage.login(validUsers[0].username, validUsers[0].password);
    await productPage.goto();
    await productPage.clickAddButton(0);
    await productPage.clickCart();
    await cartPage.checkout();
    await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "20000");
    await checkoutInfoPage.clickContinue();
    await checkoutOverviewPage.clickFinish();
  });

  test("TC-075: Finish to Checkout Complete page", async ({ checkoutCompletePage }) => {
    await expect(checkoutCompletePage.page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutCompletePage.thankYou).toHaveText("Thank you for your order!");
    await expect(checkoutCompletePage.backHomeButton).toBeVisible();
    await expect(checkoutCompletePage.genPDFButton).toBeVisible();
  });

  test("TC-076: Cart is empty after order is complete", async ({ checkoutCompletePage, cartPage }) => {
    await expect(checkoutCompletePage.cartBadge).not.toBeVisible();

    await checkoutCompletePage.clickCart();
    await expect(cartPage.page).toHaveURL(/cart\.html/);
    await expect(cartPage.productItems).toHaveCount(0);
  });

  test("TC-077: Back Home goes to product list with cart cleared", async ({ checkoutCompletePage, productPage }) => {
    await checkoutCompletePage.clickBackHome();
    await expect(productPage.page).toHaveURL(/inventory\.html/);
    await expect(productPage.cartBadge).not.toBeVisible();
    await expect(productPage.productRemoveButton).not.toBeVisible();
  });

  test("TC-078: Generate PDF order downloads the order as a PDF", async ({ checkoutCompletePage }) => {
    const downloadPromise = checkoutCompletePage.page.waitForEvent("download");
    await checkoutCompletePage.clickGenPDF();
    const download = await downloadPromise;

    expect(download.suggestedFilename())
      .toMatch(/^swag-labs-order-\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}\.pdf$/);

    const text = await readPDFText(download);
    expect(text).toContain("Sauce Labs Backpack");
    expect(text).toContain("Item total $29.99");
    expect(text).toContain("Tax $2.40");
    expect(text).toContain("Total $32.39");
  });

  test.fail("TC-079: Click go back on browser after order complete cannot place the order again", async ({ checkoutCompletePage, checkoutOverviewPage }) => {
    await checkoutCompletePage.page.goBack();
    await expect(checkoutOverviewPage.page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutOverviewPage.itemList).toHaveCount(0);
    await expect(checkoutOverviewPage.itemTotal).toContainText("$0")
    await expect(checkoutOverviewPage.tax).toContainText("$0.00")
    await expect(checkoutOverviewPage.total).toContainText("$0.00")

    await checkoutOverviewPage.clickFinish();
    await expect(checkoutCompletePage.page).not.toHaveURL(/checkout-complete\.html/);
  });

});

test.describe("CHECKOUT COMPLETE PAGE - open without finishing checkout", () => {
  test.fail("TC-080: Cannot open Checkout Complete without finishing checkout", async ({ loginPage, checkoutCompletePage, productPage }) => {
    // await loginPage.goto();
    // await loginPage.login(validUsers[0].username, validUsers[0].password);
    await productPage.goto();
    await productPage.clickAddButton(0);

    await checkoutCompletePage.goComplete();
    await expect(checkoutCompletePage.cartBadge).toHaveText("1")
    await expect(checkoutCompletePage.thankYou).not.toBeVisible();

  });
});