// Test description:
// Action: Interact with single, multi, creatable and grouped select boxes
// Input: Cypress, Pytest and testing values
// Expected: The selected values are visible in each select box
import {test, expect, Locator} from '@playwright/test';

test('5 types of ComboBox scenarios', async({page})=>{
    
    // Single Selector
    await page.goto("https://app.thetestingacademy.com/playwright/tables/select-boxes");

    const single_combobox:Locator = page.getByTestId("rs-single-input");
    await single_combobox.click();

    await single_combobox.fill("Cyp");

    const single_Searchable_Value: Locator = page.getByRole('option', {name:'Cypress'});
    await single_Searchable_Value.click();

    await expect(page.locator('#rs-single .tta-rs__single-value')).toHaveText('Cypress');

    // Multi Selector pick three options and remove 1
    const multi_selector_element:Locator = page.getByTestId("rs-multi");
    
    const input_values:string[] = ["Playwright", "Jest", "Mocha", "Pytest"];

    for(const name of input_values){
        await multi_selector_element.click();
        const select_value:Locator=page.getByRole('option', {name});
        await select_value.click();
    }

    await multi_selector_element.locator('.tta-rs__multi-value:has-text("Pytest") .tta-rs__multi-value__remove').click();

    // Creatable Multi Selector Box
    const create_a_new_option:Locator = page.getByTestId("rs-creatable-input");
    await create_a_new_option.fill("testing");
    await create_a_new_option.press('Enter');
    await expect(page.locator('#rs-creatable .tta-rs__multi-value', { hasText: 'testing' })).toBeVisible();
   
    // Grouped
    const grouped_SelectBox:Locator = page.getByTestId("rs-grouped");
    await grouped_SelectBox.click();
    await page.locator('.tta-rs__group[data-group="Edge"]')
    .getByRole('option', { name: 'Vercel Edge' })
    .click();


});