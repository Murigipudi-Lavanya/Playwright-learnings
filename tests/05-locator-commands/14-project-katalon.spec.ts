// Test description:
// Action: Open appointment booking and enter credentials
// Input: Username John Doe and password ThisIsNotAPassword
// Expected: The appointment page opens after successful login
import {test, expect, Locator} from '@playwright/test';

test('Make Appointment', async ({page}) => {

    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    const make_aapointment_btn : Locator = page.locator('a[id="btn-make-appointment"]');
    await make_aapointment_btn.click();

    const username : Locator = page.locator("input[id='txt-username']");
    const password : Locator = page.locator("input[id='txt-password']");

    const login_btn : Locator = page.locator("button[id='btn-login']");

    await username.fill("John Doe");
    await password.fill("ThisIsNotAPassword");
    await login_btn.click();

    await page.waitForTimeout(3000);

    const appointment_header: Locator = page.locator("h2");
  
    await expect(appointment_header).toHaveText("Make Appointment"); 

 });