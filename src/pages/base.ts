import { test as base } from "@playwright/test";
import { LoginPage } from "./login.page";

type baseFixures = {
    loginPage: LoginPage,
    // loginPage: LoginPage,
};

export const test = base.extend<baseFixures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
});