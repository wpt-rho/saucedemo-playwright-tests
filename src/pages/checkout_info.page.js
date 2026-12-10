import { Page } from "@playwright/test";

export class CheckoutInfoPage {
    baseURL = "https://www.saucedemo.com";

    /**
     * @param {Page} page
     */
    constructor(page) {
        this.page = page;

        this.cancelButton = page.getByTestId("cancel");
        this.continueButton = page.getByTestId("continue");
        this.firstNameInput = page.getByPlaceholder("First Name");
        this.lastNameInput = page.getByPlaceholder("Last Name");
        this.postalCodeInput = page.getByPlaceholder("Zip/Postal Code");
        this.errorMessage = page.getByTestId("error");
        this.xIcon = page.getByRole("button", { name: "Dismiss error" });

    }

    async fillCheckoutInfo(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async clickCancel() {
        await this.cancelButton.click();
    }
    async clickContinue() {
        await this.continueButton.click();
    }
    async refresh() {
        await this.page.reload();
    }
    async closeError() {
        await this.xIcon.click();
    }
    async pressEnter() {
        await this.page.keyboard.press("Enter");
    }


}