// Test description:
// Action: Navigate webtable pages and locate an employee
// Input: Employee Luca Greco
// Expected: A matching row for Luca Greco is found
import {test, expect, Locator} from '@playwright/test';

test('Get Luca employee details', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");

    const employeeWebTable:Locator = page.getByRole('table', {name:'Employees table'});

    const pageInitation:Locator = page.locator("//button[@data-testid='page-2']");
    await pageInitation.click();

    const employeeRows:Locator = employeeWebTable.getByRole('row').filter({
        has: page.locator(`td:nth-child(2)`).filter({hasText: 'Luca Greco'})
    });

    await expect(employeeRows).toHaveCount(1);
    const employeeCells: Locator = employeeRows.first().locator('td');

    const designation = (await employeeCells.nth(2).innerText()).trim();
    const email = (await employeeCells.nth(3).innerText()).trim();
    const country = (await employeeCells.nth(4).innerText()).trim();

    console.log({designation, email, country});
});