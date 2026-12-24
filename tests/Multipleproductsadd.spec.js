
const {test, expect} = require ('@playwright/test');

test('First Practice Test', async ({browser})=>
{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  //I get the tiltle and in the next step i have added the assertion to check if the correct website is opened or not 
  console.log(await page.title());
  await expect(page).toHaveTitle("Let's Shop");

  const userName = page.locator("#userEmail");
  await userName.fill("sumail@gmail.com");
  const passWorrd = page.locator("#userPassword");
  await passWorrd.fill("Sumail@123");
  const loginBtn = page.locator("[id ='login']");
  await loginBtn.click();  // Login success

  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles); // Yaha humne saare products ke  name ko nikala or print karwaya 


// yaha hume jo products chahiye wo usko dhundke add to cart karwaya 
  const products = page.locator(".card-body");
  const productName = ["iphone 13 pro","ADIDAS ORIGINAL"];

  const count = await products.count();

  for(let i=0 ; i<count ; ++i)
  {
    const currentProd = await products.nth(i).locator("b").textContent();
    if(productName.includes(currentProd))
    {
        await products.nth(i).locator("text=Add To Cart").click();
        

    }

  }





  await page.pause();


  
})