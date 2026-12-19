/*
Step 1: Register for the dialog listner
Step 2: Trigger the alert
Step 3: Verify the result
*/
import{test, expect, Locator} from '@playwright/test';

test('simple alert', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    
    // Register for the dialog listner
    page.once('dialog', async dialog => {
        console.log(dialog.type);
        console.log(dialog.message);
        await dialog.accept();
    })

     // Trigger the alert
     const simple_alert:Locator=page.getByText("Click for JS Alert");
     await simple_alert.click();

     // Verify the result
    await expect(page.locator('#result'))
        .toHaveText('You successfully clicked an alert');

});