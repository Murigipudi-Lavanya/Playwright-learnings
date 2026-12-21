// Test description:
// Action: Open a popup window and return to the parent
// Input: Click Here link
// Expected: New Window text appears, the child closes and parent text remains visible
//Test Scenario
// Practice URL: https://the-internet.herokuapp.com/windows
// 1. Open the application.
// 2. Listen for the new window
// 3. Click on Click Here.
// 4. A new window opens.
// 5. Verify the text New Window.
// 6. Close the child window.
// 7. Return to the parent window.
// 8. Verify the text Opening a new window.

import {test, expect, Locator, Page} from '@playwright/test';

test('verify text in different windows', async({page})=>{
    // Step 1 - Open the parent window
    await page.goto("https://the-internet.herokuapp.com/windows");

    // Step 2 - Listen for the new window
    const newPagePromise: Promise<Page> = page.waitForEvent('popup');

    // Step 3 - Click the link
    const linkText: Locator = page.getByRole('link', {name: 'Click Here'});
    await linkText.click();

    // Step 4 - Capture the child window
    const newPage: Page = await newPagePromise;

    // Step 5 - Verify text in the child window
    await expect(newPage.getByRole('heading', {name: 'New Window'})).toBeVisible();

    // Step 6 - Close the child window
    await newPage.close();

    // Step 8 - Verify text in the parent window
    await expect(page.getByRole('heading', {name: 'Opening a new window'})).toBeVisible();
});