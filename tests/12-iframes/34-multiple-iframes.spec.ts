// Test description:
// Action: Interact with multiple named iframes
// Input: Side frame registration link
// Expected: Main heading and footer text are visible
import {test, expect, Locator, FrameLocator} from '@playwright/test';

test('Multiple Iframes', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/frames/multi-frames");

    const mainFrame:FrameLocator = page.frameLocator('[name="main"]');
    const sideFrame:FrameLocator = page.frameLocator('[name="side"]');
    const footerFrame:FrameLocator = page.frameLocator('[name="footer"]');

    const mainFrameHeading: Locator = mainFrame.locator('h2');
    await expect(mainFrameHeading).toContainText("Main frame — ");

    const sideFrameVehicleElement: Locator = sideFrame.getByTestId("side-link-registration");
    await sideFrameVehicleElement.click();
    await expect(footerFrame.getByText("Frame practice", {exact: false})).toBeVisible();

    // Another way to get all iFrames
    const allFrames: Locator[] = await page.locator('//frame').all();
    console.log('total number of frames: ' + allFrames.length);

});