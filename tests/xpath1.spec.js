import {test} from "@playwright/test"


test('Kids', async({page}) => {
await page.goto("https://www.myntra.com/boy-tshirts");
const products = await page.locator('//li[@class="product-base"]');
const count = await products.count();
console.log("Total no. of Products : " + count);
})