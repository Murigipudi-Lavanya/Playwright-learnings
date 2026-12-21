// Test description:
// Action: Search and filter webtable employees
// Input: Names or onboarding status values
// Expected: The table displays the matching employee records
import {test, expect, Locator, Page} from '@playwright/test';


async function gotoURL(page: Page): Promise<void> {
    const pageURL = "https://app.thetestingacademy.com/playwright/webtable";

    await page.goto(pageURL);
}

async function employeeDetailsTable(page:Page): Promise<Locator>{
    return page.getByRole('table', {name: 'Employee Management System table'});
}

async function rowDetailsBasedOnHeaderName(page: Page, inputHeaderName: string, inputRegex: RegExp): Promise<Locator> {
    const employeeTable: Locator = await employeeDetailsTable(page);
    const columnHeaders = await employeeTable.getByRole('columnheader').allTextContents();
    const columnIndex = columnHeaders
        .map(header => header.trim().toLowerCase())
        .indexOf(inputHeaderName.trim().toLowerCase());
    expect(columnIndex, `Employee table should have a "${inputHeaderName}" column`).toBeGreaterThanOrEqual(0);

    const employeeRows:Locator = employeeTable.getByRole('row').filter({
        has: page.locator(`td:nth-child(${columnIndex + 1})`).filter({hasText: inputRegex})
    });

    await expect(employeeRows.first()).toBeVisible();
    return employeeRows;
}
test('Finding an element in a Webtable', async({page})=>{

    await gotoURL(page);
    const userName = "Kabir Khan";

    const webtableSearch: Locator = page.getByRole('searchbox', {name: 'Search employee table'});
    await webtableSearch.fill(userName);

    await page.getByRole('checkbox', { name: 'Select Kabir.Khan' }).check();

    //await page.pause();

});

/*
Task - Get the employee details whose username starts with letter A
*/
test('Get Employee details whose name starts with A', async({page})=>
{
    await gotoURL(page);

    const employeeRows:Locator = await rowDetailsBasedOnHeaderName(page, "Employee Name", /^A/i)
    const employeeRowCount = await employeeRows.count();
    for (let index = 0; index < employeeRowCount; index++) {
        const checkbox = employeeRows.nth(index).getByRole('checkbox');
        await checkbox.check();
        await expect(checkbox).toBeChecked();
        //await page.pause();
    }

});

/*
Task - Fetch only the Onboarding details
*/
test('Fetch only the Onboarding details', async({page}) => {
    await gotoURL(page);
    const employeeRows:Locator = await rowDetailsBasedOnHeaderName(page, "Status", /^Onboarding/i)

    await expect(employeeRows.first()).toBeVisible();
    const employeeNames: Locator = employeeRows.locator('td:nth-child(3)');

    const expectedOnboardingEmployeeNames: string[] = ['AIAnanya IyerEMP-1004', 'IDIshaan DasEMP-1009'];

    expect(expectedOnboardingEmployeeNames).toEqual(await employeeNames.allTextContents());
});
/*
Task - Fetch EMP-1008 details
*/

test('Fetch EMP-1008 details', async({page})=>{
    await gotoURL(page);
    const employeeRows: Locator = await rowDetailsBasedOnHeaderName(page, 'Employee Name', /EMP-1008/);

    await expect(employeeRows.first()).toBeVisible();
    const employeeNames: string[] = await employeeRows.locator('td').allTextContents();

    const expectedEmployeeDetails:string[] = ['','Neha.Patel','NPNeha PatelEMP-1008','Release Manager','Ahmedabad','Cloud Retail','Active'];

    expect(expectedEmployeeDetails).toEqual(employeeNames);

});