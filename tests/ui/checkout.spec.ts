import { test, expect } from '../../fixtures/pageFixtures';
import { generateCustomer } from '../../utils/dataGenerators';


test('Fill customer data', async({checkoutPage,page}) => {
    const customer = generateCustomer();
    await checkoutPage.fillInfo(customer);
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    console.log(customer.firstName, customer.lastName, customer.postalCode)
})

// test('Postal code required', async({checkoutPage}) => {
//     await checkoutPage.fillInfo(generateCustomer({ postalCode: '' }));
//     await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
// })