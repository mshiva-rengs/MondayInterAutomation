class LoginPage{
    constructor(page){
        this.page = page;

        this.signUpBtn = page.locator("a[href='/login']");
        this.LMailfield = page.locator("input[data-qa='login-email']");
        this.LPasswordField = page.locator("input[placeholder='Password']");
        this.LoginBtn = page.locator("button[data-qa='login-button']");
    }
        async loginUser(LName, LEmail){

            await this.signUpBtn.click();
            await this.LMailfield.fill(LName);
            await this.LPasswordField.fill(LEmail);
            await this.LoginBtn.click();    

        };
    
}
module.exports = { LoginPage };
