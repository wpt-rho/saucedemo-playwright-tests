import { expect } from "@playwright/test";
import { test } from "../pages/base";
import { validUsers, problemUsers } from "../test-data/users";

test.describe("PRODUCT PAGE", () => {

  test.describe("Normal User", () => {

    test.beforeEach(async ({ loginPage, productPage }) => {
      // await loginPage.goto();
      // await loginPage.login(validUsers[0].username, validUsers[0].password);
      await productPage.goto();
    });

    test("TC-018: Each product shows name, image, description, price and Add to cart button", async ({ productPage }) => {
      // chk if have 6 product items
      await expect(productPage.productItems).toHaveCount(6);
      const count = await productPage.productItems.count();

      for (let i = 0; i < count; i++) {
        const itemCard = productPage.itemCard(i);
        await expect(itemCard.name).not.toBeEmpty();
        await expect(itemCard.desc).not.toBeEmpty();
        await expect(itemCard.price).toHaveText(/^\$\d+\.\d{2}$/);
        await expect(itemCard.image).toBeVisible();
        await expect(itemCard.addButton).toBeVisible();
      }
    });

    test("TC-019: Click product name to open product detail page", async ({ productPage }) => {
      const itemCard = productPage.itemCard(0);  //from list page
      const name = await itemCard.name.textContent();
      const price = await itemCard.price.textContent();
      const src = await itemCard.image.getAttribute("src");
      await productPage.clickProductName(0);
      await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");

      const itemDetail = productPage.itemCard(0);  //from detail page
      await expect(itemDetail.name).toHaveText(name);
      await expect(itemDetail.price).toHaveText(price);
      await expect(itemDetail.image).toHaveAttribute("src", src);
    });

    test("TC-020: Click product image to open product detail page", async ({ productPage }) => {
      const itemCard = productPage.itemCard(0);  //from list page
      const name = await itemCard.name.textContent();
      const price = await itemCard.price.textContent();
      const src = await itemCard.image.getAttribute("src");
      await productPage.clickProductImage(0);
      await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");

      const itemDetail = productPage.itemCard(0);  //from detail page
      await expect(itemDetail.name).toHaveText(name);
      await expect(itemDetail.price).toHaveText(price);
      await expect(itemDetail.image).toHaveAttribute("src", src);
    });

    test("TC-021: Button state is the same on list and detail page", async ({ productPage }) => {
      await productPage.clickAddButton(0);
      const itemCard = productPage.itemCard(0);  //from list page
      await expect(itemCard.removeButton).toBeVisible();
      // const itemButton = await itemCard.button.textContent();
      await productPage.clickProductName(0);
      const itemDetail = productPage.itemCard(0);  //from detail page
      await expect(itemDetail.removeButton).toBeVisible();
    });

    test("TC-022: Default sort when page first opens", async ({ productPage }) => {
      await expect(productPage.sortSelected).toHaveText("Name (A to Z)");
      // chk if it is sorted by name A to Z
      const names = await productPage.productName.allTextContents();
      await expect(productPage.productName).toHaveText([...names].sort((a, b) => a.localeCompare(b)));
    });

    test("TC-023: Sort by Name A to Z", async ({ productPage }) => {
      await productPage.selectSort("az");
      await expect(productPage.sortSelected).toHaveText("Name (A to Z)");
      // chk if it is sorted by name A to Z
      const names = await productPage.productName.allTextContents();
      await expect(productPage.productName).toHaveText([...names].sort((a, b) => a.localeCompare(b)));
    });
    test("TC-024: Sort by Name Z to A", async ({ productPage }) => {
      await productPage.selectSort("za");
      await expect(productPage.sortSelected).toHaveText("Name (Z to A)");
      // chk if it is sorted by name Z to A
      const names = await productPage.productName.allTextContents();
      await expect(productPage.productName).toHaveText([...names].sort((a, b) => b.localeCompare(a)));
    });
    test("TC-025: Sort by Price low to high", async ({ productPage }) => {
      await productPage.selectSort("lohi");
      await expect(productPage.sortSelected).toHaveText("Price (low to high)");
      await expect(productPage.productPrice).toHaveCount(6);
      // chk if it is sorted by price low to high
      const prices = (await productPage.productPrice.allTextContents()).map(p => Number(p.replace("$", "")));
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });
    test("TC-026: Sort by Price high to low", async ({ productPage }) => {
      await productPage.selectSort("hilo");
      await expect(productPage.sortSelected).toHaveText("Price (high to low)");
      await expect(productPage.productPrice).toHaveCount(6);
      // chk if it is sorted by price high to low
      const prices = (await productPage.productPrice.allTextContents()).map(p => Number(p.replace("$", "")));
      expect(prices).toEqual([...prices].sort((a, b) => b - a));
    });

    test("TC-027: Add to cart button changes to Remove, and back", async ({ productPage }) => {
      // Add to cart
      await productPage.clickAddButton(0);
      const itemCard = productPage.itemCard(0);
      await expect(itemCard.removeButton).toBeVisible();
      // Remove
      await productPage.clickRemoveButton(0);
      await expect(itemCard.addButton).toBeVisible();
    });

    test("TC-028: Cart badge counts up when adding", async ({ productPage }) => {
      // Add to cart 1
      await productPage.clickAddButton(0);
      await expect(productPage.cartBadge).toHaveText("1");
      // 2
      await productPage.clickAddButton(1);
      await expect(productPage.cartBadge).toHaveText("2");
    });

    test("TC-029: Cart badge counts down when removing, and disappears when cart is empty", async ({ productPage }) => {
      // Add to cart 1
      await productPage.clickAddButton(0);
      await expect(productPage.cartBadge).toHaveText("1");
      // 2
      await productPage.clickAddButton(1);
      await expect(productPage.cartBadge).toHaveText("2");
      // Remove 1
      await productPage.clickRemoveButton(0);
      await expect(productPage.cartBadge).toHaveText("1");
      // Remove 2
      await productPage.clickRemoveButton(1);
      await expect(productPage.cartBadge).not.toBeVisible();
    });
    test("TC-030: Add all products, then remove all", async ({ productPage }) => {
      // Add
      for (let i = 0; i < 6; i++) {
        await productPage.clickAddButton(i);
      }
      await expect(productPage.cartBadge).toHaveText("6");
      await expect(productPage.productRemoveButton).toHaveCount(6);
      await expect(productPage.productAddButton).toHaveCount(0);

      // Remove
      for (let i = 0; i < 6; i++) {
        await productPage.clickRemoveButton(i);
      }
      await expect(productPage.cartBadge).not.toBeVisible();
      await expect(productPage.productRemoveButton).toHaveCount(0);
      await expect(productPage.productAddButton).toHaveCount(6);
    });

    test("TC-031: Click cart icon to open cart page", async ({ productPage }) => {
      await productPage.clickCart();
      await expect(productPage.page).toHaveURL("https://www.saucedemo.com/cart.html");
    });

    test("TC-032: Back to products from product detail page", async ({ productPage }) => {
      await productPage.clickProductName(0);
      await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");
      await expect(productPage.backButton).toBeVisible();
      await productPage.backToProducts();
      await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory.html");
    });

    test("TC-033: Add to cart/ Remove on detail page updates button and cart badge", async ({ productPage }) => {
      await productPage.clickProductName(0);
      await expect(productPage.page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");
      await expect(productPage.backButton).toBeVisible();
      await expect(productPage.productAddButton).toBeVisible();
      // Add to cart
      await productPage.clickAddButton(0);
      await expect(productPage.productRemoveButton).toBeVisible();
      await expect(productPage.cartBadge).toHaveText("1");
      // Remove
      await productPage.clickRemoveButton(0);
      await expect(productPage.productAddButton).toBeVisible();
      await expect(productPage.cartBadge).not.toBeVisible();
    });

    test("TC-034: Cart keeps its items after sorting and refreshing", async ({ productPage }) => {
      // Add to cart 1
      await productPage.clickAddButton(0);
      await expect(productPage.cartBadge).toHaveText("1");
      // 2
      await productPage.clickAddButton(1);
      await expect(productPage.cartBadge).toHaveText("2");
      await expect(productPage.productRemoveButton).toHaveCount(2);

      // sort
      await productPage.selectSort("hilo");
      await productPage.refresh();
      await expect(productPage.cartBadge).toHaveText("2");
      await expect(productPage.productRemoveButton).toHaveCount(2);
    });
  })

  test.describe("Problem User", () => {
    test.use({ storageState: { cookies: [], origins: [] } })

    test.beforeEach(async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(problemUsers[0].username, problemUsers[0].password);
    });

    test.fail("TC-035: Other user type: every product image is different",
      { annotation: { type: "bug", description: "bug prepared by Saucedemo for problem user" } },
      async ({ productPage }) => {
        // chk if have 6 product items
        await expect(productPage.productItems).toHaveCount(6);
        const count = await productPage.productItems.count();
        const images = await productPage.productImage.all();
        const sources = await Promise.all(images.map(image => image.getAttribute("src")));

        expect(new Set(sources).size).toBe(count);
      });


  })
});