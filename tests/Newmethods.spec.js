const {test, expect} = require ('@playwright/test');

test('New Methods Of GetBy', async ({page})=>
{

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("form input[name='name']").fill("Sumail Zoheb");
    await page.locator("[name='email']").fill("sumail@gmail.com");
    await page.getByPlaceholder("Password").fill("Sumail@123");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").click();
    await page.locator("input[name='bday']").fill("1998-04-26");
    await page.getByRole("button", {name : 'submit'}).click();
    await expect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible();
    await page.getByRole("link",{name:'Shop'}).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body").first().waitFor();
    await page.locator("app-card").filter({hasText:'Samsung Note 8'}).getByRole("button",{name:'Add '}).click();
    await page.locator("li a[class='nav-link btn btn-primary']").click();
    //await expect(page.locator("tr h4")).toHaveText("Samsung Note 8");
    await expect(page.getByText("Samsung Note 8")).toBeVisible();
    await page.getByRole("button",{name:'checkout'}).click();
    await page.getByLabel("Please choose your delivery location. ").fill("Mumbai");
    await page.getByText("I agree with the").check();
    await page.getByText("Close").click();
    await page.getByRole("button",{name:'Purchase'}).click();
    await expect(page.getByText(" Thank you! Your order will be delivered in next few weeks :-).")).toBeVisible();

     
})