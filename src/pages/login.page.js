import { Page } from "@playwright/test";
import { removeSlashUrl } from "../utils/index";

export class LoginPage {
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
        this.usernameInput = page.locator("#user-name");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.locator("#login-button");
        this.errorMessage = page.locator("[data-test='error']");
        this.xIcon = page.locator("[data-icon='xmark']");
    }

    async goto() {
        await this.page.goto(this.baseURL);
    }
    async fillUserPassword(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async getUsername() {
        return await this.usernameInput.inputValue();
    }

    async getPassword() {
        return await this.passwordInput.inputValue();
    }

    async getErrorMessage() {
        try {
            return await this.errorMessage.textContent({ timeout: 1000 }) || "";
        } catch (error) { }
        return "";
    }

    async pressEnter() {
        await this.page.keyboard.press("Enter");
    }

    async clickXIcon() {
        await this.xIcon.click();
    }

    async login(username, password) {
        await this.fillUserPassword(username, password);
        await this.clickLoginButton();
    }

}