const {test, expect} = require('@playwright/test');
class CheckoutPage{

    constructor(page)
    {
        this.page = page ;
        this.cartProducts = page.locator(".cartSection");
        this.checkOutBtn = page.locator("text=Checkout");

    }

    getProductLocator(productName)
    {
        return this.page.locator("div li").getByRole('heading', {name:productName});
    }

    async checkOut(productName)
    {
     await this.cartProducts.first().waitFor({timeout : 1500*1000});
     await expect(this.getProductLocator(productName)).toBeVisible();
     await this.checkOutBtn.click(); //click on checkout
     
    }


}

module.exports = {CheckoutPage};