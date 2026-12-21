import {test, expect, Locator} from '@playwright/test';
test.use({
    baseURL: 'https://the-internet.herokuapp.com',
    storageState: ({cookies:[], origins:[]}),
});

test.describe('Switching between tabs', ()=>{
    test.beforeEach(async ({page}) => {
        await page.goto('/windows');
    });

test('Click on link to open new tab', async({page})=> {
    const pagePromise = page.waitForEvent('popup');
    const clickHereLink:Locator = page.getByRole('link',{name:'Click Here'});
    await clickHereLink.click(); 
    const newPage = await pagePromise;

    await expect(newPage).toHaveURL(/\/windows\/new/);
    await expect(newPage.getByRole('heading', {name: 'New Window'})).toBeVisible();
});

test('close the new tab and continue on the original', async ({ page, context }) => {
    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Click Here' }).click();
    const newPage = await popupPromise;

    expect(context.pages()).toHaveLength(2);   // ≈ getWindowHandles().size()
    await newPage.close();
    expect(context.pages()).toHaveLength(1);

    // No switch back: page was never "left"
    await expect(page.getByRole('heading', { name: 'Opening a new window' })).toBeVisible();
  });
});