import {test} from '@playwright/test'

test('demoqa', async({page}) => {
    await page.goto("https://demoqa.com/automation-practice-form");
    await page.getByPlaceholder("First Name").fill("MD");
    await page.getByPlaceholder("Lastname Name").fill("AQ");
    await page.getByPlaceholder("name@example.com").fill("aq@gmail.com");
    await page.getByRole('button',{name:"submit"}).click();

    
}
)