// Test description:
// Action: Filter webtable rows
// Input: The filter criteria defined in the scenario
// Expected: The table shows only rows matching the filter

import { test, expect, Locator } from '@playwright/test';

test('Verify the Webtable Example 1', async ({ page }) => {
   await page.goto("https://awesomeqa.com/webtable.html");
   const helenRow = page.locator('#customers tr').filter({
      hasText : "Helen Bennett"
   });
   const country = await helenRow.locator('td').nth(2).innerText();

   console.log(`Helen Bennett is In - ${country}`);
   await expect(helenRow.locator('td').nth(2)).toHaveText('UK');



});
