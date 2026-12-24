const { Before, After, AfterStep, Status, setDefaultTimeout } = require("@cucumber/cucumber");
const playwright = require('@playwright/test');
const {POManager}= require('../../pageobjects/POManager');
const path = require("node:path");

setDefaultTimeout(30*1000);

Before(async function () {

      const browser = await playwright.chromium.launch({headless:false});
      const context = await browser.newContext();
      this.page = await context.newPage();
    
      this.poManager = new POManager(this.page);   // yaha change karege const poManager to this.poManager
    
});

After(async function () {
    console.log("I am the last one to execute");
    
});

AfterStep(async function ({result}) {

    if(result.status=== Status.FAILED)
    {
        await this.page.screenshot({path:'screenshotshooks.png'});
    }
    
})