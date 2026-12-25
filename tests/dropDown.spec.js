import{test} from '@playwright/test'

test('select', async({page}) =>{
    await page.goto("https://demoqa.com/select-menu");
    await page.waitForTimeout(5000);
    await page.locator('//select[@id="oldSelectMenu"]').selectOption("5");
    await page.waitForTimeout(3000);
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({label:'violet'});
    await page.waitForTimeout(3000);
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({index:2});

    //for multiple values
    await page.locator('').selectOption(["3","6","8"]);
    await page.locator('').selectOption([{label:'red'}, {label:'green' }]);
}
)

test('general', async({page}) => {
    await page.goto("https://demoqa.com/select-menu")
    await page.locator('//input[@id="react-select-2-input"]').click()
    await page.getByText('Group 1, option 1').click()
    await page.waitForTimeout(3000)
}

)