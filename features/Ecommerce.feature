 Feature: Ecommerce End to End Flow
 #Scenario 1     we are doing parallel execution example
 @Regression
 Scenario: Placing The Order         
 Given A Login to ecommerce application with "sumail@gmail.com" with "Sumail@123"
 When Add "ZARA COAT 3" to cart
 Then Verify "ZARA COAT 3" is displayed in the cart
 When enter valid detail and place the Order
 Then verify order is present in order history 

#Scenario 2
 @Validation
 Scenario Outline: Login With Invalid Credentials
 Given A Login to ecommerce application2 with "<username>" with "<password>"
 Then Verify Error Message is displayed

 #Parameterization
 Examples:
     | username        | password    |
     | sumail@gmail.com| Sumail@123  |