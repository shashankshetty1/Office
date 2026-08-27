// pages/login.page.js

// 1. EXPORT: Makes this class available to be imported by test files (like login.spec.js)
export class LoginPage {
  /**
   * 2. CONSTRUCTOR: Executes automatically when you run `new LoginPage(page)` in your test.
   * @param {import('@playwright/test').Page} page - Playwright's browser page instance passed from the test.
   */
  constructor(page) {
    // Save the incoming 'page' instance so other methods in this class can use it
    this.page = page;
    
    // 3. LOCATORS: Define DOM elements using 'this.' so they are stored on the class instance.
    // If element IDs change on the website, you ONLY update them here, not across all test files.
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // 4. NAVIGATION METHOD: Encapsulates page URL logic into a single readable function
  async navigate() {
    // Uses the page instance passed into the constructor to go to the URL
    await this.page.goto('https://www.saucedemo.com/');
  }

  // 5. ACTION METHOD: Combines multiple UI steps into one reusable workflow
  async login(username, password) {
    // 'username' and 'password' values are passed directly from your test file call:
    // e.g., await loginPage.login('standard_user', 'secret_sauce')
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}