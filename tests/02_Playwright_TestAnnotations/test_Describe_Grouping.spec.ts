import { test, expect } from '@playwright/test';

test.describe('grouping Login tests', () => {

    test('Login Test cases', async ({ page }) => {
        await page.goto('https://gmail.com');
    });
    test.fail('Go to dashboard', async ({ page }) => {
        await page.goto("https");
    });

});

test.describe.parallel('grouping Checkout tests', () => {

    test('skip for chrome browser', async ({ page, browserName }) => {
        test.skip(browserName === 'chromium'); //it will skip the execution in chromium rendering engine.
    });

    test('Go to checkout page', async ({ page }) => {
        test.slow();
        await page.goto('https://gmail.com');
    });

    test('add to cart', async ({ page }) => {
        console.log("added items to cart");
    });
});
