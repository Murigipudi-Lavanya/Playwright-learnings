// Test description:
// Action: Record and execute a TTA cart login
// Input: Username admin and password password123
// Expected: The cart login action completes successfully
// on terminal -- npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
import {test, expect} from '@playwright/test';

test('TTA cart login', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/ttacart");
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('admin');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('password123');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
});
