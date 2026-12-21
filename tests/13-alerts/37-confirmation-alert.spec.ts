// Test description:
// Action: Trigger and accept a JavaScript confirmation alert
// Input: Click for JS Confirm
// Expected: The result displays You clicked: Ok
import{test, expect, Locator} from '@playwright/test';

test('Confirmation alert', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.once('dialog', async dialog =>{
        console.log(dialog.type);
        console.log(dialog.message);
        await dialog.accept();
    });

    await page.getByText('Click for JS Confirm').click();

    // Verify the result
    await expect(page.locator('#result'))
        .toHaveText('You clicked: Ok');

    //    await expect(page.locator('#result'))
    //  .toHaveText('You clicked: Cancel');

});
