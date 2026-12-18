import {test, expect} from '../../fixtures/pageFixtures'
import { products } from '../../test-data/products';
import { sortCases } from '../../test-data/sortOptions';

test.beforeEach('Login', async({inventoryPage}) => {
    await inventoryPage.goto();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
})

test('Add to cart', async({inventoryPage}) => {
    await inventoryPage.addToCart("Sauce Labs Backpack");
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
})

test.describe('Product prices', () => {
    for(const p of products){
        test(`Price for: ${p.name}`, async({inventoryPage}) => {
            await expect(inventoryPage.itemPrice(p.name)).toHaveText(p.price);
        })
    }
})

test.describe('Sorting', () => {
  for (const s of sortCases) {
    test(`sort by ${s.option}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(s.option);
      await expect(inventoryPage.itemNames.first()).toHaveText(s.firstItem);
    });
  }
});
