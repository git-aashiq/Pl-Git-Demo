// import { test } from '@playwright/test';

// test('popup', async ({ page }) => {
//   await page.goto("https://demoqa.com/alerts");

//   page.on('dialog', async dialog => {
//     await page.waitForTimeout(3000);
//     await dialog.accept();

//     const msg = await dialog.message();
//     console.log("Alert message:", msg);

//     const type = await dialog.type();
//     console.log("Alert types:", type);
//   });

//   await page.locator('#alertButton').click();
//   // await page.waitForTimeout(3000);
// });



// test('confirm alert', async ({ page }) => {
//   await page.goto('https://demoqa.com/alerts');

//   // 1. Register the dialog listener BEFORE clicking the button
//   page.on('dialog', async (popup) => {
//     const msg = popup.message();
//     const type = popup.type();
//     console.log('Message:', msg);
//     console.log('Type:', type);

//     // Choose either accept() or dismiss()
//     await popup.accept(); 
//     // await popup.dismiss();
//   });

//   // 2. Trigger the alert
//   await page.locator('#confirmButton').click();

//   // Optional: Verify the result text on the page instead of hard-waiting
//   await expect(page.locator('#confirmResult')).toHaveText('You selected Ok');
// });

// test('prompt', async ({ page }) => {
//   await page.goto('https://demoqa.com/alerts');

//   // 1. Register the dialog listener
//   page.on('dialog', async (dialog) => {
//     console.log('Prompt message:', dialog.message());
//     await dialog.accept('Playwright');
//   });

//   // 2. Trigger the prompt alert (Note: #promtButton is spelled without an 'p' on demoqa)
//   await page.locator('#promtButton').click();

//   // Optional: Verify the prompt input appeared on the page
//   await expect(page.locator('#promptResult')).toHaveText('You entered Playwright');
// });

// test('all type alert', async ({ page }) => {
//   await page.goto('https://demoqa.com/alerts');

//   page.on('dialog', async dialog => {
//     const type = dialog.type();
//     const message = dialog.message();

//     console.log(type);
//     console.log(message);

//     if (type === 'alert') {
//       await dialog.accept();
//     } else if (type === 'confirm') {
//       await dialog.dismiss(); // or await dialog.accept();
//     } else if (type === 'prompt') {
//       await dialog.accept('Your input text here');
//     }
//   });

//   // Trigger the alerts to test the listener
//   await page.locator('#alertButton').click();
//   await page.locator('#confirmButton').click();
//   await page.locator('#promtButton').click();
// });



// import {test} from '@playwright/test'

// test('popup', async({page}) => {
//   await page.goto("https://demoqa.com/alerts");

//   page.on('dialog', async dialog => {
//     await page.waitForTimeout(3000);
//     await dialog.accept();

//     const msg = await dialog.message();
//     console.log("Alert message:", msg);

//     const type = await dialog.type();
//     console.log("Alert types:", type);
//   })

//   await page.locator('#alertButton').click();
//   // await page.waitForTimeout(3000);
// })

// test('confirm alert', async({page}) =>{
//   await page.goto("https://demoqa.com/alerts");

//   page.on('dialog', async popup => {
//     await page.waitForTimeout(3000);
//   });

//  test('confirm alert', async ({ page }) => {
//     page.on('dialog', async popup => {

//         // await popup.dismiss();
//         await popup.accept();

//         const msg = await popup.message();
//         console.log(msg);

//         const type = await popup.type();
//         console.log(type);
//     })
//     await page.locator('[id="confirmButton"]').click();
//     await page.waitForTimeout(3000);
// })

// test('prompt', async ({ page }) => {
//     await page.goto("https://demoqa.com/alerts");

//     page.on('dialog', async dialog => {
//         await page.waitForTimeout(3000);

//         await dialog.accept('Playwright');

//         const msg = await dialog.message();
//         console.log(msg);   
//         test('prompt', async({page}) =>{
//   page.on('dialog', async dialog => {
//     console.log(msg);

//     const type = await dialog.type();
//     console.log(type);
//   })

//   await page.locator('[id="promtButton"]').click();
//   await page.waitForTimeout(3000);
// })

// test('all type alert', async ({page}) => {
//   await page.goto('https://demoqa.com/alerts');

//   page.on('dialog', async dialog => {

//     const type = await dialog.type();
//     const message = await dialog.message();

//     console.log(type);
//     console.log(message);

//     if(type == 'alert')
//     {
//       await dialog.accept();
//       test('all type alert', async ({ page }) => {
//   // Note: Lines 60–61 and 63–69 are folded in the editor (likely defining `type = dialog.type()`)
//   page.on('dialog', async dialog => {
//     if (type == 'alert')
//     {
//       await dialog.accept();
//     }
//     else if (type == 'confirm')
//     {
//       await dialog.dismiss();
//     }
//     else if (type == 'prompt')
//     {
//       await dialog.accept("SDET course");
//     }
//     else
//     {
//       await dialog.dismiss();
//     }
//   })
//   await page.locator('#alertButton').click();
//   await page.locator('[id="promtButton"]').click();
//   await page.locator('[id="confirmButton"]').click();
// })

// test('general', async ({ page }) => {
//   await page.goto("https://www.flipkart.com/");

//   test('all type alert', async ({page}) => {
// })

// test('general', async({page}) => {
//   await page.goto("https://www.flipkart.com/");

//   try
//   {
//     await page.waitForTimeout(5000);
//     await page.locator('.b3wTlE').click();
//   }
//   catch
//   {
//     console.log("Popup is not displayed");
//   }
//   await page.waitForTimeout(3000);
// })

// test('makemytripe', async({page}) => {
//   await page.goto("https://www.makemytrip.com/");

//   try{
//     await page.locator('[class="commonModal__close"]').click();
//   }
//   catch
//   {test('general', async({page}) => {
//   await page.locator('.b3wTlE').click();
// }
// catch
// {
//   console.log("Popup is not displayed");
// }
//   await page.waitForTimeout(3000);
// })

// test('makemytrip', async({page}) => {
//   await page.goto("https://www.makemytrip.com/");

//   try{
//     await page.locator('[class="commonModal__close"]').click();
//   }
//   catch
//   {
//     console.log("Popup is not displayed");
//   }

// )}






import { test } from '@playwright/test';

test('popup', async ({ page }) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);
    await dialog.accept();

    const msg = await dialog.message();
    console.log("Alert message:", msg);

    const type = await dialog.type();
    console.log("Alert types:", type);
  });

  await page.locator('#alertButton').click();
  // await page.waitForTimeout(3000);
});

test('confirm alert', async ({ page }) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async popup => {
    await page.waitForTimeout(3000);
  });

  test('confirm alert', async ({ page }) => {
    page.on('dialog', async popup => {
      // await popup.dismiss();
      await popup.accept();

      const msg = await popup.message();
      console.log(msg);

      const type = await popup.type();
      console.log(type);
    });
    await page.locator('[id="confirmButton"]').click();
    await page.waitForTimeout(3000);
  });
});

test('prompt', async ({ page }) => {
  await page.goto("https://demoqa.com/alerts");

  page.on('dialog', async dialog => {
    await page.waitForTimeout(3000);

    await dialog.accept('Playwright');

    const msg = await dialog.message();
    console.log(msg);

    test('prompt', async ({ page }) => {
      page.on('dialog', async dialog => {
        console.log(msg);

        const type = await dialog.type();
        console.log(type);
      });

      await page.locator('[id="promtButton"]').click();
      await page.waitForTimeout(3000);
    });
  });
});

test('all type alert', async ({ page }) => {
  await page.goto('https://demoqa.com/alerts');

  page.on('dialog', async dialog => {
    const type = await dialog.type();
    const message = await dialog.message();

    console.log(type);
    console.log(message);

    if (type == 'alert') {
      await dialog.accept();

      test('all type alert', async ({ page }) => {
        // Note: Lines 60–61 and 63–69 are folded in the editor (likely defining `type = dialog.type()`)
        page.on('dialog', async dialog => {
          if (type == 'alert') {
            await dialog.accept();
          }
          else if (type == 'confirm') {
            await dialog.dismiss();
          }
          else if (type == 'prompt') {
            await dialog.accept("SDET course");
          }
          else {
            await dialog.dismiss();
          }
        });
        await page.locator('#alertButton').click();
        await page.locator('[id="promtButton"]').click();
        await page.locator('[id="confirmButton"]').click();
      });
    }
  });
});

test('general', async ({ page }) => {
  await page.goto("https://www.flipkart.com/");

  test('all type alert', async ({ page }) => {
  });
});

test('general', async ({ page }) => {
  await page.goto("https://www.flipkart.com/");

  try {
    await page.waitForTimeout(5000);
    await page.locator('.b3wTlE').click();
  }
  catch {
    console.log("Popup is not displayed");
  }
  await page.waitForTimeout(3000);
});

test('makemytripe', async ({ page }) => {
  await page.goto("https://www.makemytrip.com/");

  try {
    await page.locator('[class="commonModal__close"]').click();
  }
  catch {
    test('general', async ({ page }) => {
      await page.locator('.b3wTlE').click();
    });
  }
  await page.waitForTimeout(3000);
});

test('makemytrip', async ({ page }) => {
  await page.goto("https://www.makemytrip.com/");

  try {
    await page.locator('[class="commonModal__close"]').click();
  }
  catch {
    console.log("Popup is not displayed");
  }
});