// XPATH locators
import {test, expect} from '@playwright/test';

test('validate wingify xpath locators', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/login');

    let email_Input =page.locator("//input[contains(@class,'cl-internal-xif0jh')]");
    await email_Input.fill('test@test.com');

    let pwd_Input = page.locator("//input[@name='password']");
    await pwd_Input.fill('testpwd');

    let submit_Button = page.locator("//span[contains(text(),'Continue')]").first();
    await submit_Button.click();

    await page.pause();

    let errror_msg = page.locator("//p[starts-with(@id,'error-identifier')]");
    let error_msg_text = await errror_msg.textContent();

    console.log(error_msg_text);
    expect(error_msg_text).toBe("Couldn't find your account.");
})