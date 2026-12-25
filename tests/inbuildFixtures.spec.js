import {test} from '@playwright/test'

test('fixtures', async({browser}) => {
const context1 = await browser.newContext({
    recordVideo:{
        dir: 'screenrecord/'
    }
});

const page1 =await context1.newPage();
await page1.goto('https://www.amazon.in/');
const page2 = await context1.newPage();
await page2.goto('https://www.flipkart.com/');
const page3 = await context1.newPage();
await page3.goto('https://www.myntra.com/');
await page1.bringToFront();
await page1.waitForTimeout(3000);

const context2 = await browser.newContext();
const page4=await context2.newPage();
await page4.goto('https://sauce-demo.myshopify.com/');
await page4.screenshot();


}





)