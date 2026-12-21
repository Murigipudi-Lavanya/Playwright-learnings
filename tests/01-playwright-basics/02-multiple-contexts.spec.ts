// Test description:
// Action: Open and compare separate browser contexts
// Input: VWO login URL in user and admin contexts
// Expected: Each context remains isolated with its own page state
/*  context -- on a browser different user profiles
examples - one context can be user and another can be admin
*/

import {chromium} from 'playwright';


async function run() {
    //User
    const browser = await chromium.launch({ headless: false });
    const userContext = await browser.newContext();
    const userPage = await userContext.newPage();
    await userPage.goto("https://app.vwo.com/login");
    console.log("User: on login page");

    //Admin
    const adminContext = await browser.newContext();
    const adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com/login");
    console.log("Admin: on login page");

    await adminPage.close();
    await userPage.close();
    await adminContext.close();
    await userContext.close();
    await browser.close();
}
