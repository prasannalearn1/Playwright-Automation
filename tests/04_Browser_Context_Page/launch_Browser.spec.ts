import { chromium, Browser, BrowserContext, Page } from "@playwright/test";

async function launchBrowser() {

//browser launch
const browser : Browser = await chromium.launch({ headless : false});
console.log("Browser Launched");

// new context created inside the browser launched above
const context : BrowserContext = await browser.newContext();
console.log("context created");

// new page created inside the above created context
const page: Page = await context.newPage();
console.log("page opened");

// Navigate to url
await page.goto('https://google.com');

//Close the page, context and browser

await page.close();
await context.close();
await browser.close();

}