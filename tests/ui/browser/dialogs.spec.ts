import {test, expect} from '@playwright/test';

test.use({
    baseURL:'https://the-internet.herokuapp.com',
    storageState: {cookies:[], origins:[]},
});

test.describe('JS dialogs', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/javascript_alerts');
  });

  test('alert: read message and accept', async ({ page }) => {
    let message = '';
    page.once('dialog', async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();

    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
    expect(message).toBe('I am a JS Alert');
  });

   test('confirm: accept → OK', async ({ page }) => {
    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
  });

  test('confirm: dismiss → Cancel', async ({ page }) => {
    page.once('dialog', (dialog) => dialog.dismiss());
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('prompt: type text and accept', async ({ page }) => {
    page.once('dialog', (dialog) => dialog.accept('Nagaraju'));
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: Nagaraju');
  });
});