// Test description:
// Action: Log in and open appointment booking
// Input: Username John Doe and password ThisIsNotAPassword
// Expected: The Make Appointment heading is visible
import { test, expect, Locator } from '@playwright/test';

test('Cura Login', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');

  const make_appointment_btn: Locator = page.getByRole('link', { name: 'Make Appointment' });
  const userName: Locator = page.getByLabel('Username');
  const password:Locator = page.getByLabel('Password');
  const login_btn: Locator = page.getByRole('button', {name: 'Login', exact:true});

  await make_appointment_btn.click();
  await userName.fill("John Doe");
  await password.fill("ThisIsNotAPassword");
  await login_btn.click();

  await expect(page.getByRole('heading',{name: 'Make Appointment'})).toBeVisible();
  //await expect(appointment_header).toHaveText("Make Appointment");
});