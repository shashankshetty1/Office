import { test, expect } from '@playwright/test';
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    headless: false,
    launchOptions: {
      slowMo: 2000, // 1 second delay between actions
    },
  },
});

const BASE_URL = 'https://www.saucedemo.com/';
const VALID_USER = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

test.describe('SauceDemo Website Tests', () => {

  test('Verify Login Page', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForTimeout(2000);

    // Verify URL
    await expect(page).toHaveURL(BASE_URL);

    // Verify title
    await expect(page).toHaveTitle(/Swag Labs/);

    // Verify logo is visible
    await expect(page.locator('.login_logo')).toBeVisible();
    await expect(page.locator('.login_logo')).toHaveText('Swag Labs');

    // Verify username field
    const username = page.getByPlaceholder('Username');
    await expect(username).toBeVisible();
    await expect(username).toBeEditable();

    // Verify password field
    const password = page.getByPlaceholder('Password');
    await expect(password).toBeVisible();
    await expect(password).toBeEditable();

    // Verify Login button
    const loginButton = page.locator('#login-button');
    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();
  });

  test('Verify Successful Login and Inventory Page', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Username').fill(VALID_USER);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.locator('#login-button').click();

    // Verify URL
    await expect(page).toHaveURL(/.*inventory.html/);

    // Verify page title/heading
    await expect(page.locator('.title')).toHaveText('Products');

    // Verify product grid is visible
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Verify at least one product exists
    const items = page.locator('.inventory_item');
    await expect(items).not.toHaveCount(0);

    // Verify cart icon is visible
    await expect(page.locator('.shopping_cart_link')).toBeVisible();

    // Verify sort dropdown is visible
    await expect(page.locator('[data-test="product-sort-container"]')).toBeVisible();
  });

  test('Verify Failed Login Shows Error Message', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForTimeout(2000);

    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.waitForTimeout(2000);
    await page.locator('#login-button').click();

    // Verify error message is visible
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Sorry, this user has been locked out');
  });

  test('Verify Add to Cart Flow', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForTimeout(2000);

    await page.getByPlaceholder('Username').fill(VALID_USER);
    await page.getByPlaceholder('Password').fill(VALID_PASSWORD);
    await page.locator('#login-button').click();

    // Add first product to cart
    const addToCartButton = page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' });
    await addToCartButton.click();

    // Verify cart badge shows 1 item
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Go to cart
    await page.locator('.shopping_cart_link').click();

    // Verify URL
    await expect(page).toHaveURL(/.*cart.html/);

    // Verify cart contains the added item
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

});