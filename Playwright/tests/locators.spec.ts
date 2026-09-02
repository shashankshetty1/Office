import { test, expect } from '@playwright/test';

test.describe('Playwright Locator Practice', () => {

  test('Practice all important Playwright locators', async ({ page }) => {

    // ---------------------------------------------------------
    // STEP 1: Open the application
    // ---------------------------------------------------------
    await page.goto('https://example.com');


    // =========================================================
    // 1. getByRole()
    // =========================================================

    /*
      getByRole() finds an element based on its ACCESSIBILITY ROLE.

      Examples of roles:
        button
        textbox
        checkbox
        link
        heading
        combobox
        radio
        img

      This is generally one of the BEST locator strategies
      because it behaves similar to how a real user identifies
      elements.

      Example HTML:
        <button>Login</button>

      Playwright:
        page.getByRole('button', { name: 'Login' })
    */

    const loginButton = page.getByRole('button', {
      name: 'Login'
    });

    // Verify that the Login button is visible
    await expect(loginButton).toBeVisible();

    // Click the Login button
    await loginButton.click();


    // =========================================================
    // 2. getByText()
    // =========================================================

    /*
      getByText() finds an element using VISIBLE TEXT.

      Example HTML:
        <h1>Welcome to Dashboard</h1>

      Playwright:
        page.getByText('Welcome to Dashboard')

      Use this when the visible text itself is a good
      identifier for the element.

      IMPORTANT:
      getByText() is based on what the user can see.
    */

    const dashboardText = page.getByText('Dashboard');

    await expect(dashboardText).toBeVisible();


    // =========================================================
    // 3. getByLabel()
    // =========================================================

    /*
      getByLabel() finds form controls using their associated LABEL.

      Example HTML:

        <label for="username">Username</label>
        <input id="username">

      Playwright:

        page.getByLabel('Username')

      This is VERY useful for:
        - Username
        - Password
        - Email
        - Date fields
        - Checkboxes
        - Radio buttons

      Playwright understands the relationship between
      the label and input.
    */

    const usernameInput = page.getByLabel('Username');

    // Enter username
    await usernameInput.fill('testuser');


    // =========================================================
    // 4. getByPlaceholder()
    // =========================================================

    /*
      getByPlaceholder() finds an input using its
      placeholder attribute.

      Example HTML:

        <input
          placeholder="Enter username"
        >

      Playwright:

        page.getByPlaceholder('Enter username')

      This is useful when the input has a meaningful
      placeholder but no good label.

      NOTE:
      Placeholder text is NOT the same as a label.
    */

    const emailInput = page.getByPlaceholder('Enter email');

    await emailInput.fill('test@example.com');


    // =========================================================
    // 5. getByTestId()
    // =========================================================

    /*
      getByTestId() finds an element using a TEST ID.

      Example HTML:

        <button data-testid="login">
          Login
        </button>

      Playwright:

        page.getByTestId('login')

      This is very reliable when developers intentionally
      add data-testid attributes for automation testing.

      HTML:
        data-testid="login"

      Playwright:
        getByTestId('login')
    */

    const loginTestIdButton = page.getByTestId('login');

    await expect(loginTestIdButton).toBeVisible();


    // =========================================================
    // 6. getByAltText()
    // =========================================================

    /*
      getByAltText() finds an IMAGE using its ALT attribute.

      Example HTML:

        <img
          src="logo.png"
          alt="Company Logo"
        >

      Playwright:

        page.getByAltText('Company Logo')

      This is especially useful for:
        - Company logos
        - Icons
        - Images
        - Accessible image descriptions
    */

    const companyLogo = page.getByAltText('Company Logo');

    await expect(companyLogo).toBeVisible();


    // =========================================================
    // 7. getByTitle()
    // =========================================================

    /*
      getByTitle() finds an element using the HTML
      "title" attribute.

      Example HTML:

        <button title="Close">
          X
        </button>

      Playwright:

        page.getByTitle('Close')

      This is useful for buttons/icons where there may
      not be visible text.

      Example:
        Close icon
        Delete icon
        Settings icon
        Help icon
    */

    const closeButton = page.getByTitle('Close');

    await expect(closeButton).toBeVisible();


    // =========================================================
    // 8. locator()
    // =========================================================

    /*
      locator() is the more general locator method.

      You can use:
        CSS
        XPath
        Custom selectors

      Examples:

        page.locator('.login-button')

        page.locator('#username')

        page.locator('input[name="email"]')

        page.locator('//button[text()="Login"]')

      CSS example:
        .login-button
        #username
        input[type="text"]

      XPath example:
        //button[text()="Login"]

      IMPORTANT:
      Prefer user-facing locators such as:

        getByRole()
        getByText()
        getByLabel()
        getByPlaceholder()
        getByTestId()

      before using CSS/XPath when possible.
    */

    // Find element using CSS class
    const loginButtonByCSS = page.locator('.login-button');

    await expect(loginButtonByCSS).toBeVisible();


    // Find element using ID
    const usernameById = page.locator('#username');

    await expect(usernameById).toBeVisible();


    // =========================================================
    // 9. Combining locator() with CSS
    // =========================================================

    /*
      locator() can also be used when you need a
      more specific CSS selector.

      Example HTML:

        <div class="login-form">
          <input id="username">
        </div>

      CSS:

        .login-form #username
    */

    const usernameInsideLoginForm =
      page.locator('.login-form #username');

    await expect(usernameInsideLoginForm).toBeVisible();


    // =========================================================
    // 10. locator() with XPath
    // =========================================================

    /*
      XPath can locate an element based on its text
      or relationship with other elements.

      Example:

        //button[text()='Login']

      Meaning:

        //       -> search anywhere in the DOM
        button   -> find a button
        [text()] -> whose text matches
        'Login'  -> the text we want

      XPath is powerful, but don't use it unnecessarily.
    */

    const loginButtonByXPath =
      page.locator("//button[text()='Login']");

    await expect(loginButtonByXPath).toBeVisible();


    // =========================================================
    // LOCATOR PRIORITY - IMPORTANT FOR INTERVIEWS
    // =========================================================

    /*
      A good general preference order is:

      1. getByRole()
      2. getByLabel()
      3. getByPlaceholder()
      4. getByText()
      5. getByTestId()
      6. getByAltText()
      7. getByTitle()
      8. locator() with CSS
      9. XPath

      However, this is NOT a strict rule.

      Choose the locator that is:
        - Unique
        - Stable
        - Readable
        - Closest to how the user interacts
    */


    // =========================================================
    // PRACTICAL EXAMPLE - LOGIN FORM
    // =========================================================

    /*
      Imagine our application has this HTML:

      <label>Username</label>
      <input placeholder="Enter username">

      <label>Password</label>
      <input type="password">

      <button>Login</button>

      <input type="checkbox">
      <span>Remember me</span>

      We can write the test like this:
    */

    const username = page.getByLabel('Username');

    const password = page.getByLabel('Password');

    const rememberMe = page.getByRole('checkbox', {
      name: 'Remember me'
    });

    const login = page.getByRole('button', {
      name: 'Login'
    });

    // Enter username
    await username.fill('testuser');

    // Enter password
    await password.fill('Password123');

    // Select Remember Me
    await rememberMe.check();

    // Verify checkbox is selected
    await expect(rememberMe).toBeChecked();

    // Click Login
    await login.click();


    // =========================================================
    // BONUS: CHAINING LOCATORS
    // =========================================================

    /*
      Sometimes there are multiple elements with the
      same text or role.

      Example:

        <div class="login-form">
          <button>Login</button>
        </div>

        <div class="signup-form">
          <button>Login</button>
        </div>

      We can first locate the parent and then locate
      the button inside it.
    */

    const loginForm = page.locator('.login-form');

    const loginFormButton =
      loginForm.getByRole('button', {
        name: 'Login'
      });

    await loginFormButton.click();


    // =========================================================
    // BONUS: FILTER()
    // =========================================================

    /*
      Suppose there are multiple buttons with the same name.

      We can use filter() to narrow down the element.

      Example:

        <div class="user-card">
          <span>John</span>
          <button>Delete</button>
        </div>

        <div class="user-card">
          <span>David</span>
          <button>Delete</button>
        </div>

      We can locate John's card first and then click
      Delete only inside John's card.
    */

    const johnCard = page
      .locator('.user-card')
      .filter({
        hasText: 'John'
      });

    const deleteJohnButton =
      johnCard.getByRole('button', {
        name: 'Delete'
      });

    await deleteJohnButton.click();


    // =========================================================
    // FINAL CHECK
    // =========================================================

    /*
      The main purpose of locators is to tell Playwright:

      "Which element do I want to interact with?"

      Then we perform an ACTION:

        click()
        fill()
        check()
        uncheck()
        selectOption()
        press()
        hover()

      Or we perform an ASSERTION:

        toBeVisible()
        toBeEnabled()
        toBeChecked()
        toHaveText()
        toHaveValue()
    */

  });
});