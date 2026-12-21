// Test description:
// Action: Record and execute a TTA cart login
// Input: Username standard_user and password tta_secret
// Expected: The user proceeds past the login step
// on terminal -- npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('tta_secret');
  await page.locator('[data-test="login-button"]').click();
  
  await expect(page.getByText('TTACart', { exact: true }).first()).toBeVisible();
});
