// Test description:
// Action: Submit the VWO signup form
// Input: Email lav@gmail.com
// Expected: The invalid email or signup validation message is displayed
import { test, expect } from '@playwright/test';

test('Verify Error message in the VWO login page', async ({ page }) => {
  await page.goto("https://wingify.com/free-trial/");

  let userEmail = page.locator('//input[@id="free-trial-step1-email"]');
  await userEmail.fill("lav@gmail.com");

  let agree_Check = page.locator('//input[@id="free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox"]');
  await agree_Check.check();

  let policy_Check = page.locator("//input[@id='free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox']");
  await policy_Check.check();

  const accountButton = page.getByRole('button', { name: 'Create a Free Trial Account' });
  await accountButton.click();

  const errorMessage = page.locator("form[id='free-trial-step1'] div[class*='invalid-reason']");
  let actualErrorMessage = await errorMessage.textContent();
  console.log(actualErrorMessage);
  expect(actualErrorMessage).toEqual("gmail.com doesn't look like a business domain. Please use your business email.");

});