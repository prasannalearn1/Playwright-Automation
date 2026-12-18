import { test, expect, Locator} from '@playwright/test';

test('Verify the error message in the wingify ', async ({page})=>{
    
    await page.goto('https://app.wingify.com/#/login');

    let username : Locator = page.locator('#login-username');
    await username.fill('abc@gmail.com');

    let password : Locator = page.locator('#login-password');
    await password.fill('123');

    let signInButton : Locator = page.locator('#js-login-btn');
    await signInButton.click();

    await page.waitForTimeout(3000);

    let error_Msg_Text : Locator = page.locator('#js-notification-box-msg');
    let error_text_Placeholder = await error_Msg_Text.textContent();
    console.log("error message is: "+ error_text_Placeholder);

    expect(error_text_Placeholder).toBe('Your email, password, IP address or location did not match');


});
