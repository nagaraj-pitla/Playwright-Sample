import path from 'path';
import { test, expect } from '@playwright/test';

test.use({
  baseURL: 'https://the-internet.herokuapp.com',
  storageState: { cookies: [], origins: [] },
});

const sampleFile = path.join(__dirname, '../../../test-data/files/sample.txt');

test.describe('File upload', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/upload');
  });

  test('upload a file from test-data', async ({ page }) => {
    await page.locator('#file-upload').setInputFiles(sampleFile);
    await page.getByRole('button', { name: 'Upload' }).click();

    await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
    await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');
  });

  test('upload a file created in memory', async ({ page }) => {
    await page.locator('#file-upload').setInputFiles({
      name: 'generated.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('created by the test, no file on disk'),
    });
    await page.getByRole('button', { name: 'Upload' }).click();

    await expect(page.locator('#uploaded-files')).toHaveText('generated.txt');
  });

  test('upload through the file chooser', async ({ page }) => {
    const chooserPromise = page.waitForEvent('filechooser');
    await page.locator('#drag-drop-upload').click();   // a click that would open the OS dialog
    const chooser = await chooserPromise;
    await chooser.setFiles(sampleFile);

    await expect(page.locator('#drag-drop-upload')).toContainText('sample.txt');
  });
});