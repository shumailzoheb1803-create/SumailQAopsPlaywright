const { When, Then, Given } = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');
const {POManager}= require('../../pageobjects/POManager');

Given('A Login to ecommerce application with {string} with {string}', {timeout:100*1000}, async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  
  const loginPage = this.poManager.getLoginPage();
  await loginPage.loginUrl();
  console.log(await this.page.title());
  await expect(this.page).toHaveTitle("Let's Shop");
  await loginPage.validLogin(username,password);
});

When('Add {string} to cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  const productselectionPage = this.poManager.getProductselectionPage();
  await productselectionPage.searchProductAddCart(productName);
  await productselectionPage.navigateToCart();
});

Then('Verify {string} is displayed in the cart', {timeout: 100*1000},async function (productName) {
  // Write code here that turns the phrase above into concrete actions
   const checkoutPage = this.poManager.getCheckoutPage();
  await checkoutPage.checkOut(productName);
});

When('enter valid detail and place the Order', {timeout: 100*1000}, async function () {
  // Write code here that turns the phrase above into concrete actions
  const paymentdetailsPage = this.poManager.getPaymentDetailsPage();
  await paymentdetailsPage.orderPaymentDetails();
  await paymentdetailsPage.clickplaceOrder();
  const orderConfirmText = this.poManager.getOrderConfirmText();
  await orderConfirmText.orderThankUtext();
  this.orderId = await orderConfirmText.confirmPageOrderID();
  console.log(this.orderId);
});

Then('verify order is present in order history', async function () {
  // Write code here that turns the phrase above into concrete actions
  const myordersPage = this.poManager.getMyordersPage();
  await myordersPage.navigateToMyorder();
  
  await myordersPage.orderDetails(this.orderId);

});

Given('A Login to ecommerce application2 with {string} with {string}',async function (username, password) {
  
  
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await this.page.locator("#username").fill(username);
    await this.page.locator("#password").fill(password);

    await this.page.locator("#signInBtn").click();

});

Then('Verify Error Message is displayed',async function () {
    console.log(await this.page.locator("[style*='block']").textContent()); // ye error messsge text ko leke aaega
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect"); // ye assertion hai
});
