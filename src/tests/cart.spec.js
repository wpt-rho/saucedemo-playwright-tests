import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers, problemUsers } from "../test-data/users";

test.describe("CART PAGE", () => {

  test.beforeEach(async ({ loginPage, productPage }) => {
    // await loginPage.goto();
    // await loginPage.login(validUsers[0].username, validUsers[0].password);
    await productPage.goto();
  });

  test("TC-036: Cart shows the added product with the same name and price", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await expect(productPage.productRemoveButton).toBeVisible();
    const name = await productPage.itemCard(0).name.textContent();
    const price = await productPage.itemCard(0).price.textContent();
    await productPage.clickCart();

    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    const itemCard = cartPage.itemCard(0);
    await expect(itemCard.name).toHaveText(name);
    await expect(itemCard.price).toHaveText(price);
  });

  test("TC-037: Click product name to go to product detail page", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await expect(productPage.productRemoveButton).toBeVisible();
    const name = await productPage.itemCard(0).name.textContent();
    const price = await productPage.itemCard(0).price.textContent();

    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    const itemCard = cartPage.itemCard(0);
    await expect(itemCard.name).toHaveText(name);

    await cartPage.clickProductName(0);
    const productDetail = productPage.itemCard(0);
    await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");
    await expect(productDetail.name).toHaveText(name);
    await expect(productDetail.price).toHaveText(price);
    await expect(productPage.productRemoveButton).toBeVisible();
  });

  test("TC-038: Remove product from cart", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await productPage.clickAddButton(1);
    await expect(productPage.productRemoveButton).toHaveCount(2);

    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await expect(cartPage.productItems).toHaveCount(2);

    await cartPage.clickRemoveButton(0);
    await expect(cartPage.productItems).toHaveCount(1);
    await expect(cartPage.itemCard(0).name).not.toHaveText("Sauce Labs Backpack");
    await expect(cartPage.cartBadge).toHaveText("1");

    // chk if ther still have any produt 
    await expect(cartPage.productItems).toHaveCount(1);
    await cartPage.clickRemoveButton(0);
    await expect(cartPage.productItems).toHaveCount(0);
    await expect(cartPage.cartBadge).not.toBeVisible();
  });
  // Result is not consistent: browser sometimes restores the form on Back
  test.skip("TC-039: Removed item shows 'Add to cart' again on product pages", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await expect(productPage.productRemoveButton).toHaveCount(1);

    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await expect(cartPage.productItems).toHaveCount(1);
    await cartPage.clickRemoveButton(0);

    await cartPage.continueShopping();
    await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await expect(productPage.itemCard(0).addButton).toBeVisible();

    await productPage.clickProductName(0);
    await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");
    await expect(productPage.backButton).toBeVisible();
    await expect(productPage.productAddButton).toBeVisible();
  });

  test("TC-040: 'Continue Shopping' goes back to product list page", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await cartPage.continueShopping();
    await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("TC-041: 'Checkout' goes to checkout information page", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await cartPage.checkout();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
  });

  test.fail("TC-042: Checkout with an empty cart",
    { annotation: { type: "bug", description: "saucedemo allows checkout with an empty cart" } },
    async ({ productPage, cartPage }) => {
      await productPage.clickCart();
      await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
      await cartPage.checkout();
      await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    });

  test("TC-043: Each item has quantity 1", async ({ productPage, cartPage }) => {
    const totalProduct = await productPage.productItems.count();
    for (let i = 0; i < totalProduct; i++) {
      await productPage.clickAddButton(i);
    }
    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await expect(cartPage.productItems).toHaveCount(totalProduct);

    for (let i = 0; i < totalProduct; i++) {
      await expect(cartPage.productQuantity.nth(i)).toHaveText("1");
    }
  });

  test("TC-044: Cart badge equals total quantity in cart", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await productPage.clickAddButton(1);

    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await expect(cartPage.cartBadge).toHaveText("2");
    // count total quantity in cart
    const quantities = await cartPage.productQuantity.allTextContents();
    const totalQuantity = quantities.reduce((sum, quantity) => sum + Number(quantity), 0);
    await expect(cartPage.cartBadge).toHaveText(totalQuantity.toString());
  });

  test("TC-045: Cart page is empty when no product is added", async ({ productPage, cartPage }) => {
    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await expect(cartPage.productItems).toHaveCount(0);
    await expect(cartPage.cartBadge).not.toBeVisible();
  });

  test("TC-046: Every item in cart has a 'Remove' button", async ({ productPage, cartPage }) => {
    const totalProduct = await productPage.productItems.count();
    for (let i = 0; i < totalProduct; i++) {
      await productPage.clickAddButton(i);
    }
    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await expect(cartPage.productRemoveButton).toHaveCount(totalProduct);
  });

  test("TC-047: Cart items are listed in the order they were added", async ({ productPage, cartPage }) => {
    const orderLocators = [productPage.itemCard(5).name, productPage.itemCard(1).name, productPage.itemCard(2).name];
    const orderList = await Promise.all(orderLocators.map((locator) => locator.textContent()));

    await productPage.clickAddButton(5);
    await productPage.clickAddButton(1);
    await productPage.clickAddButton(2);

    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");

    await expect(cartPage.productItems).toHaveCount(orderList.length);
    for (let i = 0; i < orderList.length; i++) {
      await expect(cartPage.itemCard(i).name).toHaveText(orderList[i]);
    }
  });

  test("TC-048: Cart keeps its items after refreshing", async ({ productPage, cartPage }) => {
    await productPage.clickAddButton(0);
    await productPage.clickAddButton(1);
    await expect(productPage.productRemoveButton).toHaveCount(2);

    await productPage.clickCart();
    await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    await expect(cartPage.productItems).toHaveCount(2);
    await cartPage.refresh();
    await expect(cartPage.productItems).toHaveCount(2);
    await expect(cartPage.cartBadge).toHaveText("2");
  });

  test.fail("TC-049: Cart is not shared between users",
    { annotation: { type: "bug", description: "cart items stay after logging in as another user" } },
    async ({ productPage, cartPage, menuPage, loginPage }) => {
      await productPage.clickAddButton(0);
      await expect(productPage.productRemoveButton).toHaveCount(1);
      await productPage.clickCart();
      await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
      await expect(cartPage.productItems).toHaveCount(1);

      // logout
      await menuPage.clickMenu();
      await menuPage.clickLogoutButton();

      // login page
      await expect(loginPage.page).toHaveURL("https://www.saucedemo.com/");
      await loginPage.login(problemUsers[0].username, problemUsers[0].password);

      // product page
      await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory.html");
      await expect(productPage.cartBadge).not.toBeVisible();
      await productPage.clickCart();
      await expect(cartPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
      await expect(cartPage.productItems).toHaveCount(0);

    });

});