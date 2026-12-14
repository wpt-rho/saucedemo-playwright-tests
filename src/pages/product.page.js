import { Page } from "@playwright/test";
import { removeSlashUrl } from "../utils/index";

export class ProductPage {
    baseURL = "https://www.saucedemo.com";

    // locatorUsername = "#user-name";
    // locatorPassword = "#password";
    // locatorLoginButton = "#login-button";
    // locatorErrorMessage = "[data-test='error']";

    /**
     * @param {Page} page
     */
    constructor(page) {
        this.page = page;

        this.productItems = page.getByTestId("inventory-item");
        // this.productItemsDetail = page.locator(".inventory_details");
        this.productName = page.getByTestId("inventory-item-name");
        this.productPrice = page.getByTestId("inventory-item-price");
        this.productRemoveButton = page.getByRole("button", { name: "Remove" });
        this.productAddButton = page.getByRole("button", { name: "Add to cart" });
        this.productImage = this.productItems.getByRole("img");
        this.sortSelected = page.getByTestId("active-option");
        this.sortOptions = page.getByTestId("product-sort-container");
        this.cartBadge = page.getByTestId("shopping-cart-badge");
        this.cartIcon = page.getByTestId("shopping-cart-link");
        this.backButton = page.getByTestId("back-to-products");
    }

    itemCard(i) {
        const item = this.productItems.nth(i);
        return {
            name: item.getByTestId("inventory-item-name"),
            desc: item.getByTestId("inventory-item-desc"),
            price: item.getByTestId("inventory-item-price"),
            image: item.getByRole("img"),
            addButton: item.getByRole("button", { name: "Add to cart" }),
            removeButton: item.getByRole("button", { name: "Remove" }),
            button: item.getByRole("button"),
        };
    }

    async clickProductName(i) {
        await this.itemCard(i).name.click();
    }
    async clickProductImage(i) {
        await this.itemCard(i).image.click();
    }
    async clickAddButton(i) {
        await this.itemCard(i).addButton.click();
    }
    async clickRemoveButton(i) {
        await this.itemCard(i).removeButton.click();
    }
    async selectSort(option) {
        await this.sortOptions.selectOption(option);
    }
    async clickCart() {
        await this.cartIcon.click();
    }
    async backToProducts() {
        await this.backButton.click();
    }
    async refresh() {
        await this.page.reload();
    }
    async goto() {
        await this.page.goto(this.baseURL + '/inventory.html')
    }
}