// Test description:
// Action: Submit locked-out TTA cart credentials
// Input: Username locked_out_user and password tta_secret
// Expected: The locked-out user error message is shown
import {test, expect, Locator} from '@playwright/test';

test('TTA Cart login', async ({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

    const userName : Locator = page.getByRole('textbox', {name: 'Username'});
    const password : Locator = page.getByRole('textbox', {name: 'Password'});

    const login_btn : Locator = page.getByRole('button', {name: 'Login'});

    await userName.fill("locked_out_user");;
    await password.fill("tta_secret");
    await login_btn.click();

    const error_msg : Locator = page.getByRole('alert');
    await expect(error_msg).toContainText("Epic sadface: Sorry, this user has been locked out.");
});