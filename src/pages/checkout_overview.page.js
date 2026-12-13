import { Page } from "@playwright/test";

export class CheckoutOverviewPage {
    baseURL = "https://www.saucedemo.com";

    /**
     * @param {Page} page
     */
    constructor(page) {
        this.page = page;

        this.cancelButton = page.getByRole("button", { name: "Cancel" });
        this.finishButton = page.getByRole("button", { name: "Finish" });
        // this.cancelButton = page.getByTestId("cancel");
        // this.finishButton = page.getByTestId("finish");
        this.itemList = page.getByTestId("inventory-item");  //inventory-item
        this.itemTotal = page.getByTestId("subtotal-label");
        this.tax = page.getByTestId("tax-label");
        this.total = page.getByTestId("total-label");
        this.itemQuantity = page.getByTestId("item-quantity");
        this.paymentInfo = page.getByTestId("payment-info-value");
        this.shippingInfo = page.getByTestId("shipping-info-value");
        this.productName = page.getByTestId("inventory-item-name");
    }

    async clickCancel() {
        await this.cancelButton.click();
    }
    async clickFinish() {
        await this.finishButton.click();
    }
    async refresh() {
        await this.page.reload();
    }
    async goOverview() {
        await this.page.goto(this.baseURL + '/checkout-step-two.html')
    }


}