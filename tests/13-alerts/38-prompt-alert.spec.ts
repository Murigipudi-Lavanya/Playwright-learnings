// Test description:
// Action: Enter text into a JavaScript prompt alert
// Input: Testing
// Expected: The result displays You entered: Testing
import{test, expect, Locator} from '@playwright/test';

test('Prompt alert', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.once('dialog', async dialog =>{
        console.log(dialog.type);
        console.log(dialog.message);

        // Enter text and click OK
        await dialog.accept('Testing');

        await page.getByText('Click for JS Prompt').click();

        await expect(page.locator('#result'))
        .toHaveText('You entered: Testing');
    });


});