import {test,expect} from '@playwright/test';

test.use({
    baseURL:'https://the-internet.herokuapp.com',
    storageState: {cookies:[], origins:[]},
});

test.describe('Frames switching', () => {
    test.beforeEach(async({page}) => {
        page.goto('/nested_frames')
    const top = page.frameLocator('frame[name="frame-top"]');
    const middle = top.frameLocator('frame[name="frame-middle"]');
    const bottom = page.frameLocator('frame[name="frame-bottom"]');

    await expect(middle.locator('#content')).toHaveText('MIDDLE');
    await expect(top.frameLocator('frame[name="frame-left"]').locator('body')).toContainText('LEFT');
    // No "defaultContent" needed: bottom starts from page again
    await expect(bottom.locator('body')).toContainText('BOTTOM');
    });
    
});