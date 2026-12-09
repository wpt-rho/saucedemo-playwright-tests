import { Page } from "@playwright/test";

export class CartPage {
    baseURL = "https://www.saucedemo.com";

    /**
     * @param {Page} page
     */
    constructor(page) {
        this.page = page;

        this.productItems = page.getByTestId("inventory-item");
        this.productQuantity = page.getByTestId("item-quantity");
        this.productName = page.getByTestId("inventory-item-name");
        this.productPrice = page.getByTestId("inventory-item-price");
        this.productRemoveButton = page.getByRole("button", { name: "Remove" });
        this.cartBadge = page.getByTestId("shopping-cart-badge");
        this.cartIcon = page.getByTestId("shopping-cart-link");
        this.continueButton = page.getByTestId("continue-shopping");
        this.checkoutButton = page.getByTestId("checkout");
    }

    itemCard(i) {
        const item = this.productItems.nth(i);
        return {
            name: item.getByTestId("inventory-item-name"),
            desc: item.getByTestId("inventory-item-desc"),
            price: item.getByTestId("inventory-item-price"),
            removeButton: item.getByRole("button", { name: "Remove" }),
            quantity: item.getByTestId("item-quantity"),
        };
    }

    async clickProductName(i) {
        await this.itemCard(i).name.click();
    }
    async clickRemoveButton(i) {
        await this.itemCard(i).removeButton.click();
    }
    async clickCart() {
        await this.cartIcon.click();
    }
    async continueShopping() {
        await this.continueButton.click();
    }
    async checkout() {
        await this.checkoutButton.click();
    }
    async refresh() {
        await this.page.reload();
    }

}