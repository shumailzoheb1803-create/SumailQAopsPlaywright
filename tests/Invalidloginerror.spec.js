
const {test, expect} = require('@playwright/test')

test('practice second', async ({page})=>
{
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await page.locator("#username").fill("sumail@gmail.com");
    await page.locator("#password").fill("Sumail@123");

    await page.locator("#signInBtn").click();

    console.log(await page.locator("[style*='block']").textContent()); // ye error messsge text ko leke aaega
    await expect(page.locator("[style*='block']")).toContainText("Incorrect"); // ye assertion hai 

})