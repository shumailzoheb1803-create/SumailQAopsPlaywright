
 Feature: Ecommerce Validations
 @Validation
 Scenario Outline: Login With Invalid Credentials
 Given A Login to ecommerce application2 with "<username>" with "<password>"
 Then Verify Error Message is displayed

 #Parameterization
 Examples:
     | username        | password    |
     | sumail@gmail.com| Sumail@123  |
     | NIda@gmail.com  | NIda1234    |