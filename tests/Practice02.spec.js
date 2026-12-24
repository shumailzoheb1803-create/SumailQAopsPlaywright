
const {test, expect} = require('@playwright/test')

test('practice second', async ({page})=>
{
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@830$3mK2");
    await page.locator(".checkmark").last().click();
    await page.locator("#okayBtn").click();
    
    console.log(await page.locator(".checkmark").last().isChecked()); // ye true ya false dega
    await expect (page.locator(".checkmark").last()).toBeChecked(); // ye assertion hai ya test case pass hoga ya fail

    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("teach");

    const checkBox = page.locator("[type ='checkbox']");
    await checkBox.check();
   // await checkBox.uncheck();
  //  await checkBox.check();
    await page.locator("#signInBtn").click();

    await page.pause();
    





})