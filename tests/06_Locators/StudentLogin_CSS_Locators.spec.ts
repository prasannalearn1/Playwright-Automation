import {test, expect} from '@playwright/test';

test('test css locators', async({ page })=>{

    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    let email_Input = page.locator("input[type='email']");
    await email_Input.fill('test22@test.com');

    let pwd_Input = page.locator('#password');
    await pwd_Input.fill('testpwd');
console.log("email & pwd are provided");

    await page.locator("[class='login-btn']").click();

})