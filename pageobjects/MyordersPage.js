
const {test, expect} = require ('@playwright/test');
class MyordersPage
{
    constructor(page)
    {
        this.page = page;
        this.myorderBtn = page.locator("[routerlink='/dashboard/myorders']");
        this.ordersTable = page.locator("table");

    }

    async navigateToMyorder()
    {
        await this.myorderBtn.first().click();
        await this.ordersTable.waitFor();
    }

    async orderDetails(orderId)
    {
        

  const rows = this.page.locator("tbody tr");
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

  const orderidDetail = await this.page.locator("[class*='col-text']").textContent();
  expect(orderId.includes(orderidDetail)).toBeTruthy();
    }
}

module.exports={MyordersPage};
  