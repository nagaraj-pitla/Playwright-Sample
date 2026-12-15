import {test, expect} from '../../fixtures/pageFixtures'

test.beforeEach('Login', async({loginPage,inventoryPage}) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.pageTitle).toHaveText('Products');
})

test('Add to cart', async({inventoryPage}) => {
    await inventoryPage.addToCart("Sauce Labs Backpack");
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
})
