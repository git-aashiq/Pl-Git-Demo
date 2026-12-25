// import {test} from "@playwright/test"


// test('Kids', async({page}) => {
// await page.goto("https://www.myntra.com/boy-tshirts");
// const price = await page.locator('//span[@class="product-discountedPrice"]').allInnerTexts();
// let Num = price.map(p=>Number (p.replace("Rs. ", "")));  
// let minPrice = Math.min(...Num); 
// console.log("Minimum price for no of products:",minPrice);

// let allProducts = await page.locator
// ('//li[@class="product-base"]//child::span[@class="product-discountedPrice"] | //li[@class="product-base"][not(.//child::span[@class="product-discountedPrice"])]').innerText()

// console.log(allProducts);


// })




// import {test} from '@playwright/test'

// test('Task2', async({page}) => {
//     await page.goto('https://www.myntra.com/boy-tshirts');
//     const ProductPrice = await page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
//     console.log('Total elements:', await ProductPrice.count());
//     const Price = await ProductPrice.allInnerTexts();
//     console.log('Prices:', Price);


//     const num = Price.map((Price)=> Number(Price.replace('Rs. ','')));
//     console.log(num);

//     const minPrice = Math.min(...num);
//     console.log('The Min Price for the Products :' + minPrice);

//     const maxPrice = Math.max(...num);
//     console.log('The Max Price for the Products :' + maxPrice);

//     let ProdName = page.locator(//li[@class='product-base']//span[@class='product-discountedPrice' and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h4[@class='product-product'] | //div[@class='product-price']/span[not(*[@class]) and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h4[@class='product-product']);
//     let name = await ProdName.allInnerTexts();
//     console.log("The Min Value's Product Name:",name);

// });

import { test } from '@playwright/test'

test('kids', async ({ page }) => {
    await page.goto('https://www.myntra.com/boy-tshirts');
    const ProductPrice = await page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
    console.log('Total Products:', await ProductPrice.count());
    const Price = await ProductPrice.allInnerTexts();
    console.log('Product Prices:', Price);


    const num = Price.map((Price) => Number(Price.replace('Rs. ', '')));
    console.log(num);

    const minPrice = Math.min(...num);
    console.log('The Min Price for the Products :' + minPrice);

    const maxPrice = Math.max(...num);
    console.log('The Max Price for the Products :' + maxPrice);

    //li[@class="product-base"]//child::span[@class="product-discountedPrice"] | //li[@class="product-base"][not(.//child::span[@class="product-discountedPrice"])]
    let ProdName = page.locator(`//li[@class='product-base']//span[@class='product-discountedPrice' and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-name'] | //div[@class='product-price']/span[not(*[@class]) and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand']`);
    let FinalName = await ProdName.allInnerTexts();
    console.log("The Min Value's Product Name:", FinalName);

});

