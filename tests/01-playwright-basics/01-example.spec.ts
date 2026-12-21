// Test description:
// Action: Open the Playwright website
// Input: https://playwright.dev/
// Expected: The page title contains Playwright
import { test, expect } from '@playwright/test';

test('basic test', async({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
});