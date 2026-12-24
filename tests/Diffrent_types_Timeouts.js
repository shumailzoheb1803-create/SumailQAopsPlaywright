
const {test,expect} = require('@playwright/test');

test('Diffrent Types Of Timeouts', async({page})=>
{
    //GLobal Level to Config file me jaake karege

    //Test Level Assertion
    const increaseExpect = expect.configure({timeout:9000});
    await increaseExpect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible();

    //Assertion Steps Level Timeouts
    await expect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible({timeout : 10000});

    // Testcase Execution level Timeout

    test.setTimeout(60000);

    // Global Level TestCase Execution Timeout to Config file me jaake karege

    // Global Level Actions Steps like (Click, fill, visible etc all types of actions) to Config file me jaake karege

    // Steps Level me 

    await products.nth(i).locator("text=Add To Cart").click({timeout:15000});


    // Test Level Action Timeout

    page.setDefaultTimeout(9000);








})