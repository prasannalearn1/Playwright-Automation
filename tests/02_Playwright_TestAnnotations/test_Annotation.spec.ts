import {test, expect} from '@playwright/test';

test('simple test', async ({ page }) => {      // 95% of tests are written in this way
    await page.goto('https://demo.playwright.dev/todomvc/#/');
});

test.skip('skippedtest', async ({ page }) => {     // This test will be skipped and not executed
    await page.goto('https://demo.playwright.dev/todomvc/#/');
});

//test.only('focus on only one test', async ({ page }) => {     // This test will be executed exclusively, ignoring other tests
//    await page.goto('https://demo.playwright.dev/todomvc/#/');
//});

test.fail('Failing test', async({ page}) =>{

    expect(1).toBe(2); // This test is expected to fail and will be reported as a known issue. 
    // As we have given test.fail, this is anyways marked as a known issue and will not be reported as a failure in the test report.
});

test.fixme('fixme test', async ({ page }) => {   // This test is marked as "fixme" and will be reported as a known issue
    await page.goto('https://demo.playwright.dev/todomvc/#/');
});

// OR

test('mobile layout', async ({ page, browserName }) => {
  test.fixme(browserName === 'webkit', 'Safari renders menu wrong');

  await page.goto("https://sdet.live");
});

test('slow test', async ({ page }) => {
    test.slow(); // This test is marked as "slow" and will be reported as a known issue
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    setTimeout(() => {
        console.log('This test is slow');
    }, 5000);
});