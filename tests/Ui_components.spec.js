
const {test, expect} = require('@playwright/test');

test ('UI Components Handling', async ({browser})=>
{
    const Context = await browser.newContext();
    const page = await Context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    const dropDown = page.locator("select.form-control");
    await dropDown.selectOption("teach");

    await page.locator("//span[text()=' User']").click();
    await page.locator("button#okayBtn").click();
    console.log(await page.locator("//span[text()=' User']").isChecked());
    await expect(page.locator("//span[text()=' User']")).toBeChecked();

    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    console.log(await page.locator("#terms").isChecked());
    expect(await page.locator("#terms").isChecked()).toBeFalsy();


    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
    await page.pause();






   




});