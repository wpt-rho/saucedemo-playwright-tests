import { test as base } from "@playwright/test";
import { LoginPage } from "./login.page";
import { ProductPage } from "./product.page";
import { CartPage } from "./cart.page";
import { MenuPage } from "./menu.page";
import { CheckoutInfoPage } from "./checkout_info.page";

type baseFixtures = {
    loginPage: LoginPage,
    productPage: ProductPage,
    cartPage: CartPage,
    menuPage: MenuPage,
    checkoutInfoPage: CheckoutInfoPage,
};

export const test = base.extend<baseFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    menuPage: async ({ page }, use) => {
        await use(new MenuPage(page));
    },
    checkoutInfoPage: async ({ page }, use) => {
        await use(new CheckoutInfoPage(page));
    }
});