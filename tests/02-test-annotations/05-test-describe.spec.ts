// Test description:
// Action: Group login tests under a test suite
// Input: Valid credentials and invalid password cases
// Expected: The suite contains and executes the grouped test scenarios
/*
Describe block is used to group tests together. It can be nested and 
can contain hooks, tests, and other describe blocks. The describe 
block can be used to create a test suite for a specific feature or 
functionality of the application under test.
*/

import { test, expect } from '@playwright/test';

test.describe('Login Scenario of TTA cart', () => {

    test('valid credentials', async ({ page }) => {
        await page.goto("https://app.thetestingacademy.com/playwright/");
    });
    test('invalid password', async ({ page }) => {
        await page.goto("https://app.thetestingacademy.com/playwright/");
    });
    test.fixme('1checkout with PayPal', async ({ page }) => {
        // never executes
    });
    test.skip('checkout with PayPal', async ({ page }) => {
        // never executes
    });

});