// Test description:
// Action: Fill and submit the student login form
// Input: Email lavu.smile@gmail.com and password 123456
// Expected: The login form submission completes
import {test, expect, type Locator} from '@playwright/test';

test('Student Login', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    const input_email : Locator = page.locator('input[id="email"]');
    const input_password : Locator = page.locator('input[id="password"]');  
    const remember_me : Locator = page.locator('input[name="remember"]');
    const login_btn : Locator = page.locator('button[data-testid="login-button"]');

    await input_email.fill("lavu.smile@gmail.com");
    await input_password.fill("123456");
    await remember_me.check();

    await login_btn.click();
    await page.waitForTimeout(3000);
});