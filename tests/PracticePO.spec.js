
const {test, expect} = require ('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
const dataset = JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));

for(const data of dataset)
{
test(`First Practice Test for Login End to End ${data.productName}`, async ({page})=>
{
  // const context = await browser.newContext();
  // const page = await context.newPage();
  //  const userName = "sumail@gmail.com";
  // const passWorrd = "Sumail@123"; 
  // const productName = "iphone 13 pro"
  
  

  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.loginUrl();
  console.log(await page.title());
  await expect(page).toHaveTitle("Let's Shop");
  await loginPage.validLogin(data.userName,data.passWorrd);
// Login success

  const productselectionPage = poManager.getProductselectionPage();
  await productselectionPage.searchProductAddCart(data.productName);
  await productselectionPage.navigateToCart();

  const checkoutPage = poManager.getCheckoutPage();
  await checkoutPage.checkOut(data.productName);

  const paymentdetailsPage = poManager.getPaymentDetailsPage();
  await paymentdetailsPage.orderPaymentDetails();
  await paymentdetailsPage.clickplaceOrder();


  const orderConfirmText = poManager.getOrderConfirmText();
  await orderConfirmText.orderThankUtext();
  const orderId = await orderConfirmText.confirmPageOrderID();
  console.log(orderId);

  

  const myordersPage = poManager.getMyordersPage();
  await myordersPage.navigateToMyorder();
  
  await myordersPage.orderDetails(orderId);




  


  

})

}