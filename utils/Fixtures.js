const base = require("@playwright/test");
//const {ApiUtils} = require("./ApiUtils.js");
const {request} = require("@playwright/test");


const loginPayLoad = {userEmail: "sumail@gmail.com", userPassword: "Sumail@123"};
const OrderPayLoad = {orders: [{country: "Bahamas", productOrderedId: "6960eac0c941646b7a8b3e68"}]};



exports.customtest = base.test.extend({

    authenticatedPage : async({browser}, use)=>
        {
              const context = await browser.newContext();
              const page = await context.newPage();
              await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
              console.log(await page.title());
              const userName = page.locator("#userEmail");
              const email = "sumail@gmail.com";
              await userName.fill(email);
              const passWorrd = page.locator("#userPassword");
              await passWorrd.fill("Sumail@123");
              const loginBtn = page.locator("[id ='login']");
              await loginBtn.click();
              await page.waitForLoadState('networkidle');

              await use(page);
              //Tear Breakdown

        },

        createOrder : async({},use)=>
        {
            const apiContext = await request.newContext();
            const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
              {
                data:loginPayLoad 
              })
            
        
            const loginResponseJson = await loginResponse.json();
           // console.log(loginResponseJson);
            const token = await loginResponseJson.token;
            console.log(token);
            
            const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
              {
                data : OrderPayLoad,
                headers : {
            
                  'authorization' : token,
                  'content-type' : 'application/json'
                },
              })
            
              const orderResponseJson = await orderResponse.json();
              console.log(orderResponseJson);
              const orderId = await orderResponseJson.orders[0];

              await use({token,orderId});


        },

        testDataForOrder : 
        {
            productName : 'Adiddas Orignal',
            userName : 'sumail@gmail.com',
            userPassword : '1234567890'

        }

    



});