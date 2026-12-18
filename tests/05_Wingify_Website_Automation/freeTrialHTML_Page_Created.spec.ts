import { test, expect, Locator} from '@playwright/test';

test('create free wingify trial account', async({page}) => {

let emailInput : Locator = page.locator('#free-trial-step1-email');
let consentForMarketing : Locator = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox');
let consentForPrivacyGDPR : Locator = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
let submitButton : Locator = page.locator("//span[contains(text(),'Create a Free Trial Account')]");
let errorText : Locator = page.locator("//div[contains(text(),\"gmail.com doesn't look like a business domain. Please use your business email.\")]");

// Navigate to URL    
await page.goto("https://wingify.com/free-trial/");

// Fill the values
await emailInput.fill('prasanna.lakshmi@gmail.com');
await consentForMarketing.click();
await consentForPrivacyGDPR.click();
await submitButton.click();

let errorText_Placeholder = await errorText.innerText();

expect(errorText_Placeholder).toBe("gmail.com doesn't look like a business domain. Please use your business email.")



})