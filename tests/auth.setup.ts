import { test as setup, expect } from '../fixtures/pageFixtures';
import { users } from '../test-data/users';

const authFile = 'playwright/.auth/standard.json';

setup('authenticate as standard user', async ({ page, loginPage }) => {
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: authFile });
});