import {test, expect} from '../../fixtures/pageFixtures';


test ('valid user can login', async ({loginPage,page}) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    
});

test ('wrong password', async ({loginPage, page}) => {

    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    console.log(await loginPage.errorMessage.textContent());

    await expect(page).toHaveURL('/');
})

test('locked out user sees locked out message', async ({loginPage}) => {

  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(loginPage.errorMessage).toContainText('locked out');
});