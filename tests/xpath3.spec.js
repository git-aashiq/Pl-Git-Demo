// // to find product name of min price

import {test} from "@playwright/test"


test('Kids', async({page}) => {
await page.goto("https://www.myntra.com/boy-tshirts");
const price = await page.locator('//span[@class="product-discountedPrice"]').allInnerTexts();
let Num = price.map(p=>Number (p.replace("Rs. ", "")));  
let minPrice = Math.min(...Num); 
console.log("Minimum price for no of products:",minPrice);

let productName = await page.locator
('//span[@class="product-discountedPrice" and text()="'+minPrice+'"]/ancestor::div[@class="product-productMetaInfo"]/h3').innerText()
console.log(productName);


})


////li[@class="product-base"]//child::span[@class="product-discountedPrice"]