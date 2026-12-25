import {test} from "@playwright/test"


test('Kids', async({page}) => {
await page.goto("https://www.myntra.com/boy-tshirts");
const price = await page.locator('//span[@class="product-discountedPrice"]').allInnerTexts(); //storing as text
let Num = price.map(p=>Number (p.replace("Rs. ", ""))); //converting array[str] to num //takes each element
// p takes each element of string(price to Num) using Map()
let minPrice = Math.min(...Num) //spread num and find min
//  emptyArr =[];
// emptyArr = await Math.min(price)
console.log("Minimum price for no of products:",minPrice)
}
)