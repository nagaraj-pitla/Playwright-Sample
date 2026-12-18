import {test, expect} from '../../fixtures/pageFixtures';
import {users} from '../../test-data/users';
import {invalidLogins} from '../../test-data/loginData'
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Invalid login cases', () => {
    for(const c of invalidLogins) {
        test(`Invalid login for: ${c.title}`, async ({loginPage,page}) => {
            await loginPage.login(c.username, c.password);
            await expect(loginPage.errorMessage).toContainText(c.error);
            await expect(page).toHaveURL('/');

        })
    }

} )

test ('valid user can login', async ({loginPage,page}) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    
});