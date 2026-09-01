import {test , expect } from '@playwright/test';

test.describe('NSE Website Tests', () => {

  test('Select kannada language', async ({ page }) => {

    await page.goto('https://www.nseindia.com/');
    await expect(page).toHaveTitle(/National Stock Exchange of India/);

      // Click the language dropdown
  await page.getByText('English', { exact: true }).click();

  // Select Kannada
  await page.getByText('ಕನ್ನಡ (Kannada)', { exact: true }).click();

  // Optional: verify Kannada is selected
  await expect(page.getByText('ಕನ್ನಡ (Kannada)', { exact: true })).toBeVisible();





  });


});