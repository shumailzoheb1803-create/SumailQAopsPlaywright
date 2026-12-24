
const {test, expect} = require('@playwright/test');

test ('First Assignment Testcase', async ({browser})=>
{
    const Context = await browser.newContext();
    const page = await Context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop");

    //Register

    const registerBtn = page.locator("a.text-reset");
    await registerBtn.click();
    const firstName = page.locator("input#firstName");
    await firstName.fill("Hida");
    const lastName = page.locator("input#lastName");
    await lastName.fill("Zoheb");
    const email = page.locator("input#userEmail");
    await email.fill("Hida001@gmail.com");
    const mobile = page.locator("input#userMobile");
    await mobile.fill("7020202020");
    const gender = page.locator("[value= 'Male']");
    await gender.click();
    const pass1 = page.locator("input#userPassword");
    await pass1.fill("Ss@12345678");
    const pass2 = page.locator("input#confirmPassword");
    await pass2.fill("Ss@12345678");
    const checkBox = page.locator("[formcontrolname='required']");
    await checkBox.click();
    const register = page.locator("input#login");
    await register.click();
    const loginBtn = page.locator("button.btn");
    await loginBtn.click();

});