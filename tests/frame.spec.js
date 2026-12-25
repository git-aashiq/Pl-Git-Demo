import {test} from '@playwright/test'


test('frame', async({page}) => {
    await page.goto("https://www.tutorialspoint.com/selenium/practice/frames.php");
    const frame = await page.frameLocator("//iframe[contains(@src,'new-tab')][1]");
    await page.locator().click
})