class ProductselectionPage{

    constructor(page)
    {
        this.page = page;
        this.productText = page.locator(".card-body b");
        this.products = page.locator(".card-body");
        this.cart = page.locator("[routerlink='/dashboard/cart']");

    }

    async searchProductAddCart(productName)
    {
         await this.page.locator(".card-body b").first().waitFor();
       // await this.page.waitForLoadState('networkidle');
        const titles = await this.productText.allTextContents();
        console.log(titles); // Yaha humne saare products ke  name ko nikala or print karwaya
        // yaha hume jo products chahiye wo usko dhundke add to cart karwaya 
        const count = await this.products.count();

        for(let i=0 ; i<count ; ++i)
        {
          if(await this.products.nth(i).locator("b").textContent() === productName)
        {
            await this.products.nth(i).locator("text=Add To Cart").click();
            break;

        }
    }
}

async navigateToCart()
{
 await this.cart.click();   
}

}

module.exports = {ProductselectionPage};