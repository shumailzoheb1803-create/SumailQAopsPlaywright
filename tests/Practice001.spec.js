
const {test, expect} = require ('@playwright/test');

test.skip('First Practice Test', async ({browser})=>
{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  //I get the tiltle and in the next step i have added the assertion to check if the correct website is opened or not 
  console.log(await page.title());
  await expect(page).toHaveTitle("Let's Shop");

  const userName = page.locator("#userEmail");
  const email = "sumail@gmail.com";
  await userName.fill(email);
  const passWorrd = page.locator("#userPassword");
  await passWorrd.fill("Sumail@123");
  const loginBtn = page.locator("[id ='login']");
  await loginBtn.click();  // Login success

  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles); // Yaha humne saare products ke  name ko nikala or print karwaya 


// yaha hume jo products chahiye wo usko dhundke add to cart karwaya 
  const products = page.locator(".card-body");
  const productName = "iphone 13 pro"

  const count = await products.count();

  for(let i=0 ; i<count ; ++i)
  {
    if(await products.nth(i).locator("b").textContent() === productName)
    {
        await products.nth(i).locator("text=Add To Cart").click();
        break;

    }

  }
   // yaha hum card me check karege hamara product add hua ya nhi
  await page.locator("[routerlink='/dashboard/cart']").click();
  await page.locator("div li").first().waitFor();
  const bool = await page.locator("h3:has-text('IPHONE 13 PRO')").isVisible();
  expect(bool).toBeTruthy();

  await page.locator("text=Checkout").click(); //click on checkout

  await page.locator("[value*='4542']").fill("");
  await page.locator("[value*='4542']").fill("1234111111111111");

  const dropDown2 = page.locator("select.input").first();
  await dropDown2.selectOption("08");

  const dropDown3 = page.locator("select.input").last();
  await dropDown3.selectOption("20");
  await page.locator("[class='input txt']").first().fill("0000");
  await page.locator("[class='input txt']").last().fill("Sumail Zoheb");
  await page.locator("[name='coupon']").fill("rahulshettyacademy");
  await page.locator("[type='submit']").click(); // yaha tak humne coupon code apply tak kiya hai

  // yaha humne non static dropdown handle kiya
  await page.getByText("* Coupon Applied").waitFor();
  await page.locator("[placeholder='Select Country']").pressSequentially("ind",{delay:150});
  const dropdown4 =  page.locator(".ta-results");
  await dropdown4.waitFor();

  const optionsCount = await dropdown4.locator("button").count();

  for(let i=0 ; i<optionsCount ; ++i)
  {
    const text = await dropdown4.locator("button").nth(i).textContent();
    if(text===" India")
    {
        await dropdown4.locator("button").nth(i).click();
        break;
    }


  }

  await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);

  await page.locator("[class*='action__submit']").click();
  console.log(await page.locator("[class='hero-primary']").textContent());
  await expect(page.locator("[class='hero-primary']")).toHaveText(" Thankyou for the order. ");

  const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  console.log(orderId);


  await page.locator("[routerlink='/dashboard/myorders']").first().click();

  await page.locator("table").waitFor();

  const rows = page.locator("tbody tr");
  const rowsCount = await rows.count();

  for(let i=0 ; i<rowsCount; ++i)
  {
    const roworderID = await rows.nth(i).locator("th").textContent();
    if(orderId.includes(roworderID))
    {
       await rows.nth(i).locator("button").first().click();
        break;
    }
  }


// ye jo comment kiya hu wo bhi same hi hai jo uper likha hai

/*  await page.locator("tbody").waitFor();

  const rows = page.locator("tbody tr");

  const rowsCount = await rows.count();

  for(let i=0 ; i<rowsCount ; ++i)
  {
    const roworderID = await rows.nth(i).locator("th").textContent();
    if(orderId.includes(roworderID))
    {
        await rows.nth(i).locator("button").first().click();
        break;
    }
  }
*/
  const orderidDetail = await page.locator("[class*='col-text']").textContent();
  expect(orderId.includes(orderidDetail)).toBeTruthy();




  await page.pause();
})