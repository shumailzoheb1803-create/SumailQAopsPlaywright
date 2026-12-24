
const {test, expect} = require('@playwright/test');

test ('Multiple window Handling', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
    
    const [newPage] = await Promise.all([

        context.waitForEvent('page'),
        documentLink.click(),

    ])

    const text = await newPage.locator(".red").textContent();
    console.log(text);

    const fullText = text.split("@");
    const email = fullText [1].split(" ")[0];
    console.log(email);

    await page.locator("#username").fill(" ");
    await page.locator("#username").fill(email);
    await page.pause();
    console.log(await page.locator("#username").inputValue());
    




});