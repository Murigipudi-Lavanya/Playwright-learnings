// Test description:
// Action: Complete the BrowserStack demo checkout
// Input: User credentials, product and shipping details
// Expected: The order placed success message is displayed
import {test, expect, Locator} from '@playwright/test';

test('Verify the order placed message', async ({page}) => {

    await page.goto("https://bstackdemo.com/signin");

    const username: Locator = page.getByText("Select Username");
    const select_user: Locator = page.getByText("demouser", {exact:true});
    const password: Locator = page.getByText("Select Password");
    const select_password : Locator = page.getByText("testingisfun99", { exact: true });
    const login_btn : Locator = page.getByRole('button', {name: 'Log In', exact:true});
    const select_product: Locator = page.locator("//div[@id='1']").getByText('Add to cart');
    const checkot_buttom: Locator = page.getByText("Checkout");
    const first_name: Locator = page.getByRole('textbox', {name: 'First Name'});
    const last_name: Locator = page.getByRole('textbox', {name: 'Last Name'});
    const address: Locator = page.getByRole('textbox', {name: 'Address'});
    const state: Locator = page.getByRole('textbox', {name: 'State/Province'});
    const postal_code: Locator = page.getByRole('textbox', {name: 'Postal Code'});
    const submit_btn : Locator = page.getByRole('button', {name: 'Submit', exact:true});
    const order_placed_msg: Locator = page.locator('[data-test="shipping-address-heading"]');

    await username.click();

    await select_user.click();

    await password.click();

    await select_password.click();

    await login_btn.click();

    await select_product.click();

    await checkot_buttom.click();

    await first_name.fill("testing");

    await last_name.fill("testing");

    await address.fill("testing");

    await state.fill("testing");

    await postal_code.fill("12345");

    await submit_btn.click();

    await expect(order_placed_msg).toContainText("Your Order has been successfully placed.");
});