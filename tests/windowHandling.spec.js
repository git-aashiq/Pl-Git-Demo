import { test } from '@playwright/test';

test('Window handling', async({context, page})=>{
    await page.goto("https://www.amazon.in");
    await page.getByPlaceholder('Search Amazon.in').fill("Iphone 18pro");
    await page.locator('#nav-search-submit-button').click();

    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.getByText('iPhone 18 Pro (256 GB) - Black').click()
    ])

    await newTab.waitForLoadState();
    await newTab.getByRole('radio', {name:' 512 GB '}).click();

    await page.bringToFront();

    const [newTab2] = await Promise.all([
        context.waitForEvent('page'),
        page.getByText('iPhone 18 Pro (1 TB) - Burgundy').click()
    ]);

    
});