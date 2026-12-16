import {test, expect} from '../../fixtures/pageFixtures';
import {users} from '../../test-data/users';


test ('valid user can login', async ({loginPage,page}) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    
});

test ('wrong password', async ({loginPage, page}) => {

    await loginPage.login(users.wrongPassword.username, users.wrongPassword.password);

    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    console.log(await loginPage.errorMessage.textContent());

    await expect(page).toHaveURL('/');
})

test('locked out user sees locked out message', async ({loginPage}) => {

  await loginPage.login(users.lockedOut.username, users.lockedOut.password);

  await expect(loginPage.errorMessage).toContainText('locked out');
});