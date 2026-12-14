import { expect, test as setup } from "@playwright/test"
import { LoginPage } from "../pages/login.page"
import { validUsers } from "../test-data/users"

setup("log in", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(validUsers[0].username, validUsers[0].password);
    await expect(loginPage.page).toHaveURL(/inventory\.html/);
    await loginPage.page.context().storageState({ path: "playwright/.auth/user.json" })


});
