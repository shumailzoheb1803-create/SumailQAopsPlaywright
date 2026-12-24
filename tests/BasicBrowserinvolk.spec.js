
const {test,expect} = require('@playwright/test');

test('Browser Context Playwright Test', async ({browser})=>
{

    const Context   = await browser.newContext();
    const page = await Context.newPage();
    const userName = page.locator("input#username");
    const passWord = page.locator("input#password");
    const singIn = page.locator("[name ='signin']");
    const checkBox = page.locator("input#terms");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    await userName.fill("rahulshetty");
    await passWord.fill("12345");
    await singIn.click();
    console.log(await page.locator("[style= 'display: block;']").textContent());
    await expect (page.locator("[style= 'display: block;']")).toContainText("Incorrect");


    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await passWord.fill("Learning@830$3mK2");
    await checkBox.click();
    await singIn.click();

    console.log(await page.locator(".card-body a").first().textContent());
    console.log(await page.locator(".card-body a").nth(1).textContent());
    console.log(await page.locator(".card-body a").allTextContents());
    
















});













/*test('Second Playwright Test', async ({browser})=>
{

const Context = await browser.newContext();
const page = await Context.newPage();
await page.goto("https://www.youtube.com/");
 console.log(await page.title());
 await expect(page).toHaveTitle("YouTube");

});*/