import {test as base} from '@playwright/test';
import { LoginPage, InventoryPage } from '../pages';

export type PageFixtures = {
    loginPage:LoginPage;
    inventoryPage:InventoryPage;
};

export const test = base.extend<PageFixtures> ({
    loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
},
    inventoryPage: async({page},use) => {
        await use(new InventoryPage(page));
    }
})

export {expect} from '@playwright/test';
