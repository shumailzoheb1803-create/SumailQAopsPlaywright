
const {test, expect,request} = require ('@playwright/test');

const loginPayLoad = {userEmail: "sumail@gmail.com", userPassword: "Sumail@123"};
const OrderPayLoad = {orders: [{country: "Bahamas", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;

test.beforeAll(async()=>{

const apiContext = await request.newContext();
const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
  {
    data:loginPayLoad 
  })

expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson = await loginResponse.json();
console.log(loginResponseJson);
token = await loginResponseJson.token;
console.log(token);

const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
  {
    data : OrderPayLoad,
    headers : {

      'authorization' : token,
      'content-type' : 'application/json'
    },
  })

  const orderResponseJson = await orderResponse.json();
  console.log(orderResponseJson);
  orderId = await orderResponseJson.orders[0];


})


test('Place An Order via API', async ({page}) =>
{


  page.addInitScript(value=>
  {
    window.localStorage.setItem('token', value);
  },token);

 await page.goto("https://rahulshettyacademy.com/client");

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