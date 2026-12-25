// To find non-discounted products


import {test} from "@playwright/test"

test('nonDiscounted', async({page}) => {
await page.goto("https://www.myntra.com/boy-tshirts");

let Not = await page.locator
('//li[@class="product-base"][not(.//child::span[@class="product-discountedPrice"])]');
}

)