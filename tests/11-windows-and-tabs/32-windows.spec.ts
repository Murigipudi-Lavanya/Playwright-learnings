// Test description:
// Action: Open a popup tab and close it
// Input: Open anchor button
// Expected: Popup heading Hello from the popup tab is visible and parent content remains
import {test, expect, Locator, Page} from '@playwright/test';

test('Navigate to a different window by clicking a button', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/windows-tabs");

    // At parent page if we click on a button it will navigate to different tab
    // so before that we need to add an event listener

    const newPagePromise: Promise<Page> = page.waitForEvent("popup");

    // click the button on parent page
    const btn:Locator = page.getByTestId("open-anchor");
    await btn.click();

    // navigate to a new page
    const newpage:Page = await newPagePromise;
    const heading:Locator = newpage.getByTestId('popup-heading');
    await expect(heading).toContainText("Hello from the popup tab");
    const close_window_btn:Locator = newpage.getByText("Close this popup");
    await close_window_btn.click();

    // check whether the child page is closed and also test flow navigated to parent
    const parent_page_heading:Locator = page.getByText("Open new windows & tabs");
    await expect(parent_page_heading).toBeVisible();
              
});