import {test} from '@playwright/test'

test('title', async({page})=> {
    await page.goto('https://www.flipkart.com/');
    await page.waitfortimeout(2000);
    await page.goto('https://www.redbus.in/');
    await page.waitfortimeout(2000);
    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(2000);
    await page.goBack();
    await page.goForward();
})

test('redbus', async({page}) => {
    await page.goto("https://www.redbus.in/");
    const URL = await page.url();
    console.log(URL);
    
    const title = await page.title();
    console.log(title);
}
)