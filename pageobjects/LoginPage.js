class LoginPage{

    constructor(page)
    {
        this.page = page;
        this.userName = page.locator("#userEmail");
        this.passWorrd = page.locator("#userPassword");
        this.loginBtn = page.locator("[id ='login']");
        
    }

    async loginUrl()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLogin(userName,passWorrd)
    {
        await this.userName.fill(userName);
        await this.passWorrd.fill(passWorrd);
        await this.loginBtn.click();
    }


}

module.exports = {LoginPage};
