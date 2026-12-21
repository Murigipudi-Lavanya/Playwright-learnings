// Test description:
// Action: Open custom dropdowns and select options
// Input: TypeScript and Nuxt values
// Expected: Each dropdown displays the selected option
import {test, expect, Locator} from '@playwright/test';

test('Custome Dropdowns', async({page})=>
{
   await page.goto("https://app.thetestingacademy.com/playwright/tables/dropdowns");

   // Type1
   const dropDown1: Locator = page.getByTestId("lang-trigger");
   await dropDown1.click();

   const selectValue: Locator = page.getByRole('option', { name: 'TypeScript' });
   await selectValue.click();

   await expect(dropDown1).toContainText("TypeScript");

   //Type 2
   const dropDown2: Locator = page.getByTestId("dropdown-framework");
   await dropDown2.click();

   const selectOption: Locator = page.getByRole('option', {name:'Nuxt'});
   await selectOption.click();

   await expect(dropDown2).toContainText("Nuxt");

   //Type 3
   const dropDown3: Locator = page.getByTestId("dropdown-experience");
   await dropDown3.click();

   const dropdown3_selectvalue:Locator = page.getByRole('option', {name: "Senior (7+ years)"});
   await dropdown3_selectvalue.click();

   await expect(dropDown3).toContainText("Senior (7+ years)");

});