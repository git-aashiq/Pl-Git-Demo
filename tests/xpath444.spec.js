// import { test } from '@playwright/test';

// /**
//  * 1. Cleans raw text prices and converts them to numbers (Method Chaining)
//  * @param {string[]} priceTexts
//  * @returns {number[]}
//  */
// const formatPrices = (priceTexts) => 
//   priceTexts
//     .map(text => Number(text.replace(/[^0-9]/g, '')))
//     .filter(num => num > 0);

// /**
//  * 2. Finds brands matching a specific price using Dynamic XPath Axes
//  * @param {import('@playwright/test').Page} page
//  * @param {number} price
//  * @returns {Promise<string[]>}
//  */
// const getBrandsByPrice = async (page, price) => {
//   // Axis flow: Price Span -> UP to Ancestor MetaInfo -> DOWN to Child Brand
//   const xpath = `
//     //div[@class='product-price']//span[normalize-space(.)='Rs. ${price}']
//     /ancestor::div[@class='product-productMetaInfo']
//     /child::h3[@class='product-brand']
//   `;

//   return await page.locator(xpath).allInnerTexts();
// };

// /**
//  * 3. Orchestrator function: Calls helper functions and chains their return values
//  * @param {import('@playwright/test').Page} page
//  */
// const findCheapestProducts = async (page) => {
//   const allPricesXPath = "//div[@class='product-price']//span[@class='product-discountedPrice' or not(@class)]";

//   // Playwright API Chaining
//   const rawTexts = await page.locator(allPricesXPath).allInnerTexts();

//   // Calling Function 1 -> returns number[]
//   const prices = formatPrices(rawTexts);
//   const minPrice = Math.min(...prices);

//   // Calling Function 2 with minPrice parameter -> returns string[]
//   const cheapestBrands = await getBrandsByPrice(page, minPrice);

//   console.log(`Lowest Price: Rs. ${minPrice}`);
//   console.log('Matching Brands:', cheapestBrands);
// };

// // Main Test Block
// test('Min Priced Product', async ({ page }) => {
//   await page.goto('https://www.myntra.com/boy-tshirts');
//   await findCheapestProducts(page);
// });

// import { test } from '@playwright/test';

// /**
//  * 1. Function for Minimum Price
//  * @param {number[]} prices
//  * @returns {number}
//  */
// function getMinPrice(prices) {
//     return Math.min(...prices);
// }

// /**
//  * 2. Function for Maximum Price
//  * @param {number[]} prices
//  * @returns {number}
//  */
// function getMaxPrice(prices) {
//     return Math.max(...prices);
// }

// /**
//  * 3. Function with Dynamic XPath Axes to get Min Price Product Name
//  * @param {import('@playwright/test').Page} page
//  * @param {number} minPrice
//  * @returns {Promise<string[]>}
//  */
// async function getMinProductName(page, minPrice) {
//     const prodName = page.locator(`
//         //li[@class='product-base']//span[@class='product-discountedPrice' and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand'] | 
//         //div[@class='product-price']/span[not(*[@class]) and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand']
//     `);
//     return await prodName.allInnerTexts();
// }

// /**
//  * 4. Main Function calling other functions inside it
//  * @param {import('@playwright/test').Page} page
//  */
// async function findProductDetails(page) {
//     const productPrice = page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
//     console.log('Total Products:', await productPrice.count());

//     const priceTexts = await productPrice.allInnerTexts();
//     console.log('Product Prices:', priceTexts);

//     const num = priceTexts.map((price) => Number(price.replace('Rs. ', '')));
//     console.log(num);

//     // Calling Min & Max functions
//     const minPrice = getMinPrice(num);
//     console.log('The Min Price for the Products :' + minPrice);

//     const maxPrice = getMaxPrice(num);
//     console.log('The Max Price for the Products :' + maxPrice);

//     // Calling Dynamic XPath function using minPrice parameter
//     const finalName = await getMinProductName(page, minPrice);
//     console.log("The Min Value's Product Name:", finalName);
// }


// test('kids', async ({ page }) => {
//     await page.goto('https://www.myntra.com/boy-tshirts');
//     await findProductDetails(page);
// });


// import { test } from '@playwright/test';

// /**
//  * 1. Function for Min Price
//  * @param {number[]} num
//  * @returns {number}
//  */
// function getMinPrice(num) {
//     return Math.min(...num);
// }

// /**
//  * 2. Function for Max Price
//  * @param {number[]} num
//  * @returns {number}
//  */
// function getMaxPrice(num) {
//     return Math.max(...num);
// }

// /**
//  * 3. Function for Dynamic XPath
//  * @param {import('@playwright/test').Page} page
//  * @param {number} minPrice
//  * @returns {Promise<string[]>}
//  */
// async function getMinProductName(page, minPrice) {
//     let ProdName = page.locator(`//li[@class='product-base']//span[@class='product-discountedPrice' and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand'] | //div[@class='product-price']/span[not(*[@class]) and contains(.,'${minPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand']`);
//     return await ProdName.allInnerTexts();
// }

// test('kids', async ({ page }) => {
//     await page.goto('https://www.myntra.com/boy-tshirts');

//     const ProductPrice = page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
//     console.log('Total Products:', await ProductPrice.count());

//     const Price = await ProductPrice.allInnerTexts();
//     console.log('Product Prices:', Price);

//     const num = Price.map((Price) => Number(Price.replace('Rs. ', '')));
//     console.log(num);

//     // Calling Min function
//     const minPrice = getMinPrice(num);
//     console.log('The Min Price for the Products :' + minPrice);

//     // Calling Max function
//     const maxPrice = getMaxPrice(num);
//     console.log('The Max Price for the Products :' + maxPrice);

//     // Calling Dynamic XPath function
//     let FinalName = await getMinProductName(page, minPrice);
//     console.log("The Min Value's Product Name:", FinalName);
// });


// import { test } from '@playwright/test';

// /**
//  * 1. Function for finding the minimum price
//  * @param {number[]} num
//  * @returns {number}
//  */
// function findMinPrice(num) {
//     return Math.min(...num);
// }

// /**
//  * 2. Function for displaying product names using Dynamic XPath
//  * @param {import('@playwright/test').Page} page
//  * @param {number} price
//  * @returns {Promise<void>}
//  */
// async function displayProductNamesByPrice(page, price) {
//     let ProdName = page.locator(`//li[@class='product-base']//span[@class='product-discountedPrice' and contains(.,'${price}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand'] | //div[@class='product-price']/span[not(*[@class]) and contains(.,'${price}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand']`);
//     let FinalName = await ProdName.allInnerTexts();
//     console.log(`Product Names for Rs. ${price}:`, FinalName);
// }

// test('kids', async ({ page }) => {
//     await page.goto('https://www.myntra.com/boy-tshirts');

//     const ProductPrice = page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
//     console.log('Total Products:', await ProductPrice.count());

//     const Price = await ProductPrice.allInnerTexts();
//     console.log('Product Prices:', Price);

//     const num = Price.map((Price) => Number(Price.replace('Rs. ', '')));
//     console.log(num);

//     // Calling Function 1 to find min price
//     const minPrice = findMinPrice(num);
//     console.log('The Min Price for the Products :' + minPrice);

//     const maxPrice = Math.max(...num);
//     console.log('The Max Price for the Products :' + maxPrice);

//     // Calling Function 2 to display product names via dynamic XPath
//     await displayProductNamesByPrice(page, minPrice);
// });





// import { test } from '@playwright/test';

// async function MinimumPrice(page) {
//     const Product_Price = page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
//     console.log('Total Products:', await Product_Price.count());
//     const Price = await Product_Price.allInnerTexts();
//     console.log('Product Prices:', Price);

//     const num = Price.map((p) => Number(p.replace('Rs. ', '')));
//     console.log(num);

//     const minPrice = Math.min(...num);
//     console.log('The Min Price for the Products :' + minPrice);

//     const maxPrice = Math.max(...num);
//     console.log('The Max Price for the Products :' + maxPrice);


//     let FinalName = await ProductName(page, minPrice);
//     console.log("The Min Value's Product Name:", FinalName);

// }

// async function ProductName(page, minimumPrice) {
//     let ProductName = page.locator(`//li[@class='product-base']//span[@class='product-discountedPrice' and contains(.,'${minimumPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand'] | //div[@class='product-price']/span[not(*[@class]) and contains(.,'${minimumPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand']`);
//     const FinalProductName =  await ProductName.allInnerTexts();
//     return FinalProductName
// }

// test('kids', async ({ page }) => {
//     await page.goto('https://www.myntra.com/boy-tshirts');



//     MinimumPrice(page);

    
// });

import { test } from '@playwright/test';

async function MinimumPrice(page) {
    const productPrice = page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
    console.log('Total Products:', await productPrice.count());
    const priceText = await productPrice.allInnerTexts();
    console.log('Product Prices:', priceText);

    const prices = priceText.map((price) => Number(price.replace('Rs. ', '')));
    console.log(prices);

    const minPrice = Math.min(...prices);
    console.log('The Min Price for the Products :' + minPrice);


    let productName = await ProductName(page, minPrice);
    console.log("The Min Value's Product Name:", productName);
}

async function ProductName(page, minimumPrice) {
    let productName = page.locator(`//li[@class='product-base']//span[@class='product-discountedPrice' and contains(.,'${minimumPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand'] | //li[@class='product-base']//div[@class='product-price']/span[not(*[@class]) and contains(.,'${minimumPrice}')]/ancestor::div[@class='product-productMetaInfo']/child::h3[@class='product-brand']`);
    const finalProductName = await productName.allInnerTexts();
    return finalProductName;
}

test('kids', async ({ page }) => {
    await page.goto('https://www.myntra.com/boy-tshirts');

    await MinimumPrice(page);
});
