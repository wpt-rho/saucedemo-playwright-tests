import { Page } from "@playwright/test";
import { removeSlashUrl } from "../utils/index";

export class LoginPage {
    baseURL = "https://www.saucedemo.com";

    locatorUsername = "#user-name";
    locatorPassword = "#password";
    locatorLoginButton = "#login-button";
    locatorErrorMessage = "[data-test='error']";

    /**
     * @param {Page} page
     */
    constructor(page) {
        this.page = page;
        // this.usernameInput = page.locator("#user-name");
        // this.passwordInput = page.locator("#password");
        // this.loginButton = page.locator("#login-button");
    }

    async goto() {
        await this.page.goto(this.baseURL);
    }
    async fillUserPassword(username, password) {
        await this.page.locator(this.locatorUsername).fill(username);
        await this.page.locator(this.locatorPassword).fill(password);
    }

    async clickLoginButton() {
        await this.page.locator(this.locatorLoginButton).click();
    }

    async getUsername() {
        return await this.page.locator(this.locatorUsername).inputValue();
    }

    async getPassword() {
        return await this.page.locator(this.locatorPassword).inputValue();
    }

    async getErrorMessage() {
        try {
            return await this.page.locator(this.locatorErrorMessage).textContent({ timeout: 1000 }) || "";
        } catch (error) { }
        return "";
    }

    isValidUrl() {
        const url = removeSlashUrl(this.page.url());
        // console.log(url, this.baseURL);
        // console.log(url === this.baseURL);
        return url === this.baseURL;
    }
}