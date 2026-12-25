import {test} from '@playwright/test'


test('ratings', async({page}) => {
    await page.goto("https://www.amazon.in/");
    await page.locator('[id="twotabsearchtextbox"]').fill('iPhone 18 Pro');
    await page.locator('[id="nav-search-submit-button"]').click();
    await page.waitForLoadState(); 
    const prodRatings = await page.locator(" //h2[contains(@aria-label,' iPhone 18 Pro') and not (contains(@aria-label,' iPhone 18 Pro Max'))] /ancestor::div[@data-cy='title-recipe'] /following-sibling::div[@data-cy='reviews-block'] //descendant:: span[@class='a-size-small a-color-base']")
    const ratings = await prodRatings.allInnerTexts();
    console.log('ratings:', ratings);



    const r = ratings.map((rating)=> Number(rating));
    console.log(r);


    const maxRatings = Math.max(...r);
    console.log('The Max ratings for the Products : ' + maxRatings);

    await page.locator(`//h2[contains(@aria-label,"iPhone 18 Pro") and not(contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[@class="a-size-small a-color-base" and contains(.,'${maxRatings}')]/ancestor::div[@class="a-section a-spacing-small a-spacing-top-small"]//input[@name="submit.addToCart"]/ancestor::div[@class="a-section a-spacing-small a-spacing-top-small"]//input[@name="submit.addToCart"]`).first().click();

    console.log('Added to Cart.');



    
    
})
