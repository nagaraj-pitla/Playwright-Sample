import {test as base} from '@playwright/test';
import { LoginPage, InventoryPage, CheckoutPage } from '../pages';

export type PageFixtures = {
    loginPage:LoginPage;
    inventoryPage:InventoryPage;
    checkoutPage:CheckoutPage;
};

export const test = base.extend<PageFixtures> ({
    loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
},
    inventoryPage: async({page},use) => {
        await use(new InventoryPage(page));
    },

    checkoutPage: async({page}, use) => {
        const checkoutPage = new CheckoutPage(page);
        await checkoutPage.goto();
        await use(checkoutPage);
    }
})

export {expect} from '@playwright/test';
