import { test, expect } from '@playwright/test';

test('Full HD Test Execution', async ({ browser }) => {

    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 },
        locale: 'fr-FR',
        timezoneId: 'Europe/Paris',
        geolocation: { latitude: 48.8566, longitude: 2.3522 },
        permissions: ['geolocation'],
    });
    const page = await context.newPage();
    await page.goto('https://app.wingify.com');

    await context.close();
});

test('Mobile view execution', async ({ browser }) => {
    const iphoneview = {
        viewport: { width: 375, height: 667 },
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
    }

    const context1 = await browser.newContext(iphoneview);
    const page = await context1.newPage();
    await page.goto('https://app.wingify.com');

    await context1.close();
});