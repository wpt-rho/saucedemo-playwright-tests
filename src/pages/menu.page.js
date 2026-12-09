import { Page } from "@playwright/test";
import { removeSlashUrl } from "../utils/index";

export class MenuPage {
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

        this.menuButton = page.getByRole("button", { name: "Open Menu" });
        this.logoutButton = page.getByRole("button", { name: "Logout" });

    }

    async goto() {
        await this.page.goto(this.baseURL);
    }

    async clickMenu() {
        await this.menuButton.click();
    }
    async clickLogoutButton() {
        await this.logoutButton.click();
    }


}