import test from '@playwright/test' 

test('Nested Frame', async({page}) => {
    await page.goto("https://www.hyrtutorials.com/p/frames-practice.html");
    // const frame1 = await page.frameLocator("#frm1");
    // await frame1.locator('#course').selectOption('Javascript');

    // const frame2 = await page.frameLocator('#frm2');
    // await frame2.locator('[id="firstName"]').fill("md");
    // await frame2.locator('[id="lastName"]').fill("aq");
    // await frame2.locator('[id="malerb"]').check();
    // await frame2.locator('[id="englishchbx"]').check();

    const frame3 = await page.frameLocator('#frm3');
    const frame3_2 = await frame3.frameLocator('#frm2');
    await frame3_2.locator('[id="firstName"]').fill("md");
    await frame3_2.locator('[id="lastName"]').fill("aq");
    await frame3_2.locator('[id="malerb"]').check();
    await frame3_2.locator('[id="englishchbx"]').check();


})