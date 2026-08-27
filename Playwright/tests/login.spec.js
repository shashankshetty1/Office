// login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page'; // Adjust the import path as necessary   


test.describe('SauceDemo Live Login Tests', () => {

  test('Valid user can log in successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    // Using real credentials provided on the site
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify redirection to inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('Locked out user sees an error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('locked_out_user', 'secret_sauce');

    // Verify error locator defined in POM
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

});