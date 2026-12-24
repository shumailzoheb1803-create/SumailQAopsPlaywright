const {LoginPage} = require('./LoginPage');
const {ProductselectionPage} = require('./ProductselectionPage');
const {CheckoutPage} = require('./CheckoutPage');
const {PaymentDetailsPage} = require('./PaymentDetailsPage');
const {OrderConfirmText} = require('./OrderConfirmText');
const {MyordersPage} = require('./MyordersPage');


class POManager
{

constructor(page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.productselectionPage = new ProductselectionPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
    this.paymentdetailsPage = new PaymentDetailsPage(this.page);
    this.orderConfirmText = new OrderConfirmText(this.page);
    this.myordersPage = new MyordersPage(this.page);


}

getLoginPage()
{
    return this.loginPage;
}

getProductselectionPage()
{
    return this.productselectionPage;
}

getCheckoutPage()
{
    return this.checkoutPage;
}

getPaymentDetailsPage()
{
    return this.paymentdetailsPage;
}

getOrderConfirmText()
{
    return this.orderConfirmText;
}

getMyordersPage()
{
    return this.myordersPage;
}



}
module.exports = {POManager};