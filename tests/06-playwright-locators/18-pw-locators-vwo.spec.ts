// Test description:
// Action: Log in using Playwright locators
// Input: test@example.com and testpassword
// Expected: The login action completes and validation is tested
import {test, expect, Locator} from '@playwright/test';

test("VWO login page using Playwright Locators", async({page}) => {

    await page.goto("https://app.wingify.com/#/login");

    const userName : Locator = page.getByRole('textbox', {name: 'Email address'});
    const password : Locator = page.getByPlaceholder('Enter password');

   // const rememberMe : Locator = page.locator('.checkbox-radio-icon.checkbox-radio-icon--checked > use').first();
    const login_btn : Locator = page.getByRole('button', { name: 'Sign in', exact: true });

    await userName.fill("test@example.com");
    await password.fill("testpassword");
  //  await rememberMe.check();
    await login_btn.click();

    page.pause();
});