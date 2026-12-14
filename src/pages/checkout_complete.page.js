import { Page } from "@playwright/test";

export class CheckoutCompletePage {
    baseURL = "https://www.saucedemo.com";

    /**
     * @param {Page} page
     */
    constructor(page) {
        this.page = page;

        this.backHomeButton = page.getByRole("button", { name: "Back Home" });
        this.genPDFButton = page.getByRole("button", { name: "Generate PDF order" });

        this.thankYou = page.getByTestId("complete-header");
        this.cartBadge = page.getByTestId("shopping-cart-badge");
        this.cartIcon = page.getByTestId("shopping-cart-link");

    }

    async clickBackHome() {
        await this.backHomeButton.click();
    }
    async clickGenPDF() {
        await this.genPDFButton.click();
    }
    async clickCart() {
        await this.cartIcon.click();
    }
    async refresh() {
        await this.page.reload();
    }


    async goOverview() {
        await this.page.goto(this.baseURL + '/checkout-step-two.html')
    }
    async goComplete() {
        await this.page.goto(this.baseURL + '/checkout-complete.html')
    }


}