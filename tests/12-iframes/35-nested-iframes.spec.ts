// Test description:
// Action: Enter values in nested frames
// Input: Aishwarya Rai, Wife and Playwright
// Expected: Each nested frame field accepts the supplied value
import{test, expect, Locator, FrameLocator} from '@playwright/test';

test("Nested Iframes", async({page})=>{
    await page.goto('https://selectorshub.com/iframe-scenario/');

    // inside the iframe 1 we have iframe 2
    // inside the iframe 2 we have iframe 3
    const iframe1:FrameLocator = page.frameLocator('#pact1:visible'); 
    const iframe2:FrameLocator=iframe1.frameLocator('#pact2:visible');    
    const iframe3:FrameLocator=iframe2.frameLocator('#pact3:visible');

    await iframe1.locator('#inp_val').fill('Aishwarya Rai');
    await iframe2.getByPlaceholder('Current Crush Name').fill('Wife');
    await iframe3.locator('#glaf').fill('Playwright');

    const headerText = await iframe1.locator('h3').innerText();
    console.log(headerText);

});