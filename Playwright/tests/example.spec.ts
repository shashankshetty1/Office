import { test, expect } from '@playwright/test';

test.describe('Playwright Website Tests', () => {

  test('Verify Playwright Home Page', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    // Verify URL
    await expect(page).toHaveURL('https://playwright.dev/');

    // Verify title
    await expect(page).toHaveTitle(/Playwright/);

    // Verify logo is visible
    await expect(page.getByAltText('Playwright logo')).toBeVisible();

    // Verify main heading
    await expect(
      page.getByRole('heading', { name: 'Playwright enables reliable end-to-end testing for modern web apps.' })
    ).toBeVisible();

    // Verify Get Started button
    const getStarted = page.getByRole('link', { name: 'Get started' });
    await expect(getStarted).toBeVisible();
    await expect(getStarted).toBeEnabled();

    // Verify navigation menu items
    await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'API' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Community' })).toBeVisible();
  });

  test('Verify Get Started Page', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await page.getByRole('link', { name: 'Get started' }).click();

    // Verify URL
    await expect(page).toHaveURL(/.*intro/);

    // Verify heading
    await expect(
      page.getByRole('heading', { name: 'Installation' })
    ).toBeVisible();

    // Verify page contains installation commands
    await expect(page.locator('body')).toContainText('npm init playwright@latest');

    // Verify sidebar is visible
    await expect(page.locator('nav')).toBeVisible();
  });

});