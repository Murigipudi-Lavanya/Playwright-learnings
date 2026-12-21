// Test description:
// Action: Fill the vehicle registration form inside an iframe
// Input: Mini Cooper, Lavanya, A12345Z, 2010 and vehicle notes
// Expected: The form fields accept the supplied values
import{test, expect, Locator, FrameLocator} from '@playwright/test';

test('Single Iframe', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/frames/");

    const vehicleFrame:FrameLocator = page.frameLocator('#frame-one');

    const vehicleName:Locator = vehicleFrame.locator('#RESULT_TextField-1');
    await vehicleName.fill('Mini Cooper');

    const ownerName: Locator= vehicleFrame.locator('#RESULT_TextField-2');
    await ownerName.fill("Lavanya");

    const registrationNumber:Locator= vehicleFrame.locator('#RESULT_TextField-3');
    await registrationNumber.fill("A12345Z");

    const vehicleType: Locator= vehicleFrame.locator('#RESULT_RadioButton-1');
    await vehicleType.selectOption('SUV');

    const year:Locator = vehicleFrame.locator('#RESULT_TextField-4');
    await year.fill("2010");

    const notes:Locator = vehicleFrame.locator('#RESULT_TextArea-1');
    await notes.fill("Vehicle Notes Testing");

    const submit_btn:Locator = vehicleFrame.getByRole('button', {name:'Submit registration'});
    await submit_btn.click();

    const submitted_vehicle_details = await vehicleFrame.locator('#vehicle-output').innerText();

    console.log("submitted_vehicle_details");

});
