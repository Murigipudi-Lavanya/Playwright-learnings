// Test description:
// Action: Add and delete an employee in OrangeHRM
// Input: Lav test employee
// Expected: The employee is created, found and deleted
import{test, expect, Locator} from '@playwright/test';

test("Login, add user and delete that user", async({page}) =>{

    const loginUserName = "Admin";
    const loginPassword = "admin123";

    // Navigate to website
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Login
    const userName:Locator = page.getByPlaceholder("Username");
    const password:Locator = page.getByPlaceholder("Password");
    const login_btn:Locator = page.getByRole('button', {name: " Login "});

    await userName.fill(loginUserName);
    await password.fill(loginPassword);
    await login_btn.click();

    //Navigate to PIM and an employee
    const pim:Locator = page.getByRole('link', {name: "PIM"});
    await pim.click();

    const add_Employee_btn: Locator = page.getByRole('button', {name: " Add "});
    await add_Employee_btn.click();

    // Enter New Employee Details
    const firstName:Locator = page.getByPlaceholder("First Name");
    const middleName:Locator = page.getByPlaceholder("Middle Name");
    const lastName:Locator= page.getByPlaceholder("Last Name");
    const save_btn:Locator = page.getByRole('button', { name: 'Save' });

    await firstName.fill("Lav");
    await middleName.fill("test");
    await lastName.fill("employee");
    await save_btn.click();

    // Search for the employee details which was added
    await pim.click();
    //const toggle_btn: Locator = page.locator('button[class="oxd-icon-button"]');
    //await toggle_btn.click();
    const employee_name_to_search:Locator = page.getByPlaceholder("Type for hints...").first();
    await employee_name_to_search.click();
    await employee_name_to_search.fill("Lav test employee");
    const search_btn:Locator = page.getByRole('button', {name: 'Search'});
    await search_btn.click();


    // Delete the record
    const delete_icon_btn:Locator = page.locator('div.oxd-table-cell-actions').locator('button').nth(1);
    await delete_icon_btn.click();

    const confirm_delete_btn:Locator = page.getByText("Yes, Delete");
    await confirm_delete_btn.click();

});