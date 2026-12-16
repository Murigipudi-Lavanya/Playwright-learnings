import {test, expect, Locator} from '@playwright/test';


test('Finding an element in a Webtable', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    const userName = "Kabir Khan";
    const employeeWebTable : Locator = page.getByLabel("Employee Management System table");

    const row: Locator =  employeeWebTable.locator("tbody tr").filter({hasText: userName});

    const selectUser: Locator = row.locator("td").nth(0);

    console.log(selectUser);

    await selectUser.click();


});
