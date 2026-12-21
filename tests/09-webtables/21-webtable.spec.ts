// Test description:
// Action: Search for an employee in the web table
// Input: An employee name or table filter value
// Expected: Only matching employee rows are returned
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
