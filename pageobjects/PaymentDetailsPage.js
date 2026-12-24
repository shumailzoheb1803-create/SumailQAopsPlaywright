
class PaymentDetailsPage {

    constructor(page)
    {
        this.page = page;
        this.creditCardNo = page.locator("[value*='4542']");
        this.monthField = page.locator("select.input");
        this.dateField = page.locator("select.input");
        this.ccvCodeField = page.locator("[class='input txt']");
        this.nameonCreditfield = page.locator("[class='input txt']");
        this.couponcodeField = page.locator("[name='coupon']");
        this.couponButton = page.locator("[type='submit']");
        this.selectCountryDrop = page.locator("[placeholder='Select Country']");
        this.dropdownValues = page.locator(".ta-results");
        this.placeOrderBtn = page.locator("[class*='action__submit']");



    }

    async orderPaymentDetails()
    {
        await this.creditCardNo.fill("");
  await this.creditCardNo.fill("1234111111111111");

  const dropDown2 = this.monthField.first();
  await dropDown2.selectOption("08");

  const dropDown3 = this.dateField.last();
  await dropDown3.selectOption("20");
  await this.ccvCodeField.first().fill("0000");
  await this.nameonCreditfield.last().fill("Sumail Zoheb");
  await this.couponcodeField.fill("rahulshettyacademy");
  await this.couponButton.click(); // yaha tak humne coupon code apply tak kiya hai

  // yaha humne non static dropdown handle kiya
  await this.page.getByText("* Coupon Applied").waitFor();
  await this.selectCountryDrop.pressSequentially("ind",{delay:150});
  const dropdown4 =  this.dropdownValues;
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



    }

    async clickplaceOrder()
    {
        await this.placeOrderBtn.click();
    }

}

module.exports = {PaymentDetailsPage};










  

 // await expect(page.locator(".user__name [type='text']").first()).toHaveText(userName);

  