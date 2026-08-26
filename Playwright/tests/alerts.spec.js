import { test, expect } from '@playwright/test';

test.skip('Handle JavaScript Alert', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Listen for the browser dialog
    page.on('dialog', async dialog => {

        console.log('Dialog type:', dialog.type());
        console.log('Dialog message:', dialog.message());

        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am a JS Alert');

        await dialog.accept();
    });

    // Click "Click for JS Alert"
    await page.getByRole('button', {
        name: 'Click for JS Alert'
    }).click();

    // Verify result
    await expect(page.locator('#result'))
        .toHaveText('You successfully clicked an alert');

       await page.waitForTimeout(2000); // Wait for 2 seconds to observe the result
});



test.skip('Handle Confirm Dialog', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enable dialog window handler
    page.on('dialog', async dialog => {

        console.log('Dialog type:', dialog.type());
        console.log('Dialog message:', dialog.message());

        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');

        await dialog.accept(); // Close using OK button
        // await dialog.dismiss(); // Close using Cancel button
    });

    // Click Confirm Box button
    await page.getByRole('button', { name: 'Confirmation Alert' }).click();

    // Verify result
    await expect(page.locator('#demo'))
        .toHaveText('You pressed OK!');

    await page.waitForTimeout(1000);
});


// For basic Playwright/browser dialog handling, you mainly need to know these 3 types:

// Dialog	Purpose	             Playwright action
// Alert	Shows a message	     dialog.accept()
// Confirm	Asks OK/Cancel	     accept() or dismiss()
// Prompt	Asks user for input	 accept('text') or dismiss()


test.only('Handle prompt  Dialog', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enable dialog window handler
    page.on('dialog', async dialog => {

        console.log('Dialog type:', dialog.type());
        console.log('Dialog message:', dialog.message());

        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');

        await dialog.accept('Shetty'); // Close using OK button
        // await dialog.dismiss(); // Close using Cancel button
    });

    // Click Prompt Box button
    await page.locator('#promptBtn').click();

    // Verify result
    await expect(page.locator('#demo'))
        .toHaveText('Hello Shetty! How are you today?');

    await page.waitForTimeout(1000);
});