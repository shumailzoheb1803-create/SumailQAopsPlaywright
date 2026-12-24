const {test,expect} = require('@playwright/test')

class OrderConfirmText
{
    constructor(page)
    {
        this.page = page;
        this.thanksText = page.locator("[class='hero-primary']");
        this.orderID = page.locator(".em-spacer-1 label.ng-star-inserted");
    }

    async orderThankUtext()
    {
        console.log(await this.thanksText.textContent());
        await expect(this.thanksText).toHaveText(" Thankyou for the order. ");

    }

    async confirmPageOrderID()
    {
        const orderId = await this.orderID.textContent();
        console.log(orderId);
        return orderId;
    }
}

module.exports={OrderConfirmText};

  
  