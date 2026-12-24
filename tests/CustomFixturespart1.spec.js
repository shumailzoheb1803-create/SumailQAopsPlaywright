
const {expect} = require ('@playwright/test');
const {customtest}= require('../utils/Fixtures')



customtest('Place An Order via Custom Fixture', async ({authenticatedPage,createOrder,testDataForOrder}) =>
{


  await authenticatedPage.goto("https://rahulshettyacademy.com/client");

  await authenticatedPage.locator("[routerlink='/dashboard/myorders']").first().click();

  await authenticatedPage.locator("table").waitFor();

  await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
  console.log(createOrder.orderId);

})