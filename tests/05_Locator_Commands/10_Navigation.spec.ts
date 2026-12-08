import { test, expect} from '@playwright/test';

test('Verify the page loaded', async({page})=>{

       await page.goto(
            "https://app.thetestingacademy.com/playwright/multiple_element_filter",
            {
               timeout: 4500,
               waitUntil:'load',
               referer : 'https://google.com' // referer is used to 
               // tell the server where the request is coming from. It can be used for analytics, 
               // security, and other purposes.
            }
        )

});