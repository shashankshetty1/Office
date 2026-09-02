import { test, expect } from '@playwright/test';

/**
 * SAUCE DEMO — PLAYWRIGHT LOCATOR REFERENCE
 * URL: https://www.saucedemo.com/
 *
 * This file demonstrates the different Playwright locator strategies
 * available on Sauce Demo, with comments explaining WHY each strategy
 * was chosen. Sauce Demo is built with `data-test` attributes on almost
 * every element, so `getByTestId()` is the most reliable choice — but
 * this file also shows role-, text-, and CSS-based locators so you can
 * see the alternatives and when you'd reach for them.
 *
 * NOTE: By default Playwright looks for `data-testid`. Sauce Demo uses
 * `data-test` instead, so we configure the test id attribute below.
 */

// Tell Playwright to treat "data-test" as the test-id attribute
// (Sauce Demo does NOT use the default "data-testid").
test.beforeEach(async ({ page }) => {
  page.locator('body'); // placeholder no-op to keep hook structure obvious
});

test.use({ testIdAttribute: 'data-test' });

const BASE_URL = 'https://www.saucedemo.com/';

test.describe('Sauce Demo — Locator Reference', () => {

  test.only('Login page locators', async ({ page }) => {
    await page.goto(BASE_URL);

    // --- getByTestId(): preferred, uses data-test attribute ---
    const usernameInput = page.getByTestId('username');          // <input data-test="username">
    const passwordInput = page.getByTestId('password');          // <input data-test="password">
    const loginButton = page.getByTestId('login-button');        // <input data-test="login-button">
    const errorMessage = page.getByTestId('error');              // shown on failed login
    const errorCloseBtn = page.getByTestId('error-button');      // "x" on the error banner

    // --- Alternative: CSS attribute selector (equivalent to getByTestId) ---
    const usernameInputCss = page.locator('[data-test="username"]');

    // // --- Alternative: getByPlaceholder(), useful when there's no data-test ---
    // const usernameByPlaceholder = page.getByPlaceholder('Username');
    // const passwordByPlaceholder = page.getByPlaceholder('Password');

    // // --- Alternative: getByRole(), best for accessibility-driven testing ---
    // const loginButtonByRole = page.getByRole('button', { name: 'Login' });

    // await usernameInput.fill('standard_user');
    // await passwordInput.fill('secret_sauce');
    // await loginButton.click();

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Login error state locators', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.getByTestId('username').fill('locked_out_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    // Error banner text — getByText() matches visible text content
    const lockedOutError = page.getByText('Sorry, this user has been locked out.');
    await expect(lockedOutError).toBeVisible();

    // Same element via data-test, more robust than text matching
    // (won't break if the copy/wording changes)
    await expect(page.getByTestId('error')).toBeVisible();
  });

  test('Inventory / Products page locators', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    // --- Page title / header ---
    const pageTitle = page.getByTestId('title'); // "Products" heading

    // --- Product sort dropdown ---
    const sortDropdown = page.getByTestId('product-sort-container'); // <select>
    // Selecting via label instead of value:
    // await sortDropdown.selectOption({ label: 'Price (low to high)' });

    // --- Product grid / individual items ---
    // Sauce Demo repeats data-test="inventory-item" for every product card,
    // so use .locator() to scope, then index or filter to narrow down.
    const allProductCards = page.locator('[data-test="inventory-item"]');
    const firstProductCard = allProductCards.first();

    // Locating a SPECIFIC product by its visible name, then scoping
    // downwards to that card's "Add to cart" button. This pattern
    // (locate by text, then relative-locate a child) is very common.
    const backpackCard = page.locator('[data-test="inventory-item"]', {
      has: page.getByText('Sauce Labs Backpack'),
    });
    const backpackAddToCartBtn = backpackCard.getByRole('button', { name: 'Add to cart' });

    // --- Add to cart / Remove buttons use dynamic data-test values ---
    // e.g. data-test="add-to-cart-sauce-labs-backpack"
    //      data-test="remove-sauce-labs-backpack"
    const addBackpackDirect = page.getByTestId('add-to-cart-sauce-labs-backpack');
    const removeBackpackDirect = page.getByTestId('remove-sauce-labs-backpack');

    // --- Product name & price (inside a card) ---
    const productNameLink = firstProductCard.locator('.inventory_item_name');
    const productDesc = firstProductCard.locator('.inventory_item_desc');
    const productPrice = firstProductCard.locator('.inventory_item_price');

    // --- Product image ---
    const productImage = firstProductCard.locator('img.inventory_item_img');

    // --- Cart icon (top right) & badge showing item count ---
    const cartIcon = page.getByTestId('shopping-cart-link');
    const cartBadge = page.getByTestId('shopping-cart-badge'); // only present when cart > 0

    // --- Hamburger menu ---
    const menuButton = page.getByTestId('react-burger-menu-btn');
    const closeMenuButton = page.getByTestId('react-burger-cross-btn');
    const allItemsLink = page.getByTestId('inventory-sidebar-link');
    const aboutLink = page.getByTestId('about-sidebar-link');
    const logoutLink = page.getByTestId('logout-sidebar-link');
    const resetAppStateLink = page.getByTestId('reset-sidebar-link');

    // --- Footer ---
    const footer = page.locator('.footer');
    const twitterLink = page.locator('[data-test="social-twitter"]');
    const facebookLink = page.locator('[data-test="social-facebook"]');
    const linkedinLink = page.locator('[data-test="social-linkedin"]');

    await expect(pageTitle).toHaveText('Products');
    await addBackpackDirect.click();
    await expect(cartBadge).toHaveText('1');
  });

  test('Cart page locators', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();

    // --- Cart page elements ---
    const cartTitle = page.getByTestId('title'); // "Your Cart"
    const cartItems = page.locator('[data-test="inventory-item"]'); // reused component
    const cartItemName = cartItems.first().locator('.inventory_item_name');
    const cartItemQty = cartItems.first().locator('.cart_quantity');
    const removeItemBtn = page.getByTestId('remove-sauce-labs-backpack');

    // --- Navigation buttons ---
    const continueShoppingBtn = page.getByTestId('continue-shopping');
    const checkoutBtn = page.getByTestId('checkout');

    await expect(cartTitle).toHaveText('Your Cart');
    await checkoutBtn.click();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('Checkout Step One (info) locators', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();

    // --- Form fields ---
    const firstNameInput = page.getByTestId('firstName');
    const lastNameInput = page.getByTestId('lastName');
    const postalCodeInput = page.getByTestId('postalCode');

    // --- Buttons ---
    const cancelBtn = page.getByTestId('cancel');
    const continueBtn = page.getByTestId('continue');

    // --- Validation error (appears if fields are empty) ---
    const checkoutError = page.getByTestId('error');

    await firstNameInput.fill('John');
    await lastNameInput.fill('Doe');
    await postalCodeInput.fill('12345');
    await continueBtn.click();

    await expect(page).toHaveURL(/checkout-step-two/);
  });

  test('Checkout Step Two (overview) locators', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('lastName').fill('Doe');
    await page.getByTestId('postalCode').fill('12345');
    await page.getByTestId('continue').click();

    // --- Order summary items (same inventory-item component again) ---
    const overviewItems = page.locator('[data-test="inventory-item"]');

    // --- Price summary block ---
    const subtotalLabel = page.getByTestId('subtotal-label'); // "Item total: $..."
    const taxLabel = page.getByTestId('tax-label');
    const totalLabel = page.getByTestId('total-label');

    // --- Payment / shipping info summary ---
    const paymentInfoLabel = page.locator('.summary_info_label').first();
    const shippingInfoLabel = page.locator('.summary_info_label').nth(1);

    // --- Buttons ---
    const cancelBtn = page.getByTestId('cancel');
    const finishBtn = page.getByTestId('finish');

    await expect(totalLabel).toBeVisible();
    await finishBtn.click();

    await expect(page).toHaveURL(/checkout-complete/);
  });

  test('Checkout Complete page locators', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('lastName').fill('Doe');
    await page.getByTestId('postalCode').fill('12345');
    await page.getByTestId('continue').click();
    await page.getByTestId('finish').click();

    // --- Confirmation elements ---
    const completeHeader = page.getByTestId('complete-header'); // "Thank you for your order!"
    const completeText = page.getByTestId('complete-text');
    const backHomeBtn = page.getByTestId('back-to-products');
    const ponyExpressImg = page.locator('.pony_express');

    await expect(completeHeader).toHaveText('Thank you for your order!');
    await backHomeBtn.click();

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Locating by chained / filtered strategies (advanced patterns)', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    // filter(): narrow a list locator to items matching a condition
    const bikeLight = page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: 'Sauce Labs Bike Light' });
    await expect(bikeLight).toBeVisible();

    // nth(): pick a specific index from a list of matches
    const secondProduct = page.locator('[data-test="inventory-item"]').nth(1);

    // chaining locator -> locator to scope a search to a subtree
    const secondProductAddBtn = secondProduct.getByRole('button', { name: /add to cart/i });

    // getByText with exact match to avoid partial-text false positives
    const exactTitle = page.getByText('Products', { exact: true });

    await expect(exactTitle).toBeVisible();
  });

});