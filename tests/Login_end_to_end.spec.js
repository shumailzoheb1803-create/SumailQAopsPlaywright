
const {test, expect} = require('@playwright/test');

test ('First Assignment Testcase', async ({browser})=>
{
    const Context = await browser.newContext();
    const page = await Context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop");


    //Login

    const logemail = page.locator("#userEmail");
    await logemail.fill("");
    await logemail.fill("Hida001@gmail.com");

    const loginpass = page.locator("#userPassword");
    await loginpass.fill("Ss@12345678");

    const login = page.locator("#login");
    await login.click();

    //first product lane ke liye

   // console.log(await page.locator("div.card-body b").first().textContent());

   // ALl the product laane ke liye 
   
   await page.waitForLoadState('networkidle');
   const allTitle = await page.locator("div.card-body b").allTextContents();
   console.log(allTitle);

   




});