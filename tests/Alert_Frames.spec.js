
const {test,expect} = require('@playwright/test')

test('Alert and Frames',async({page})=> {

    page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    

    
    // page.on('dialog', dialog=>dialog.accept());
    // await page.locator("#alertbtn").click();
    // await page.pause();
    page.on('dialog', dialog=>dialog.dismiss());
    await page.locator("#confirmbtn").click();


    await page.locator("#checkBoxOption1").check();

    await page.locator("#mousehover").hover();
    await page.getByText("Reload").click();

    const framePage = page.frameLocator("#courses-iframe");
    await framePage.getByRole("link",{name:'Mentorship'}).click();



})