const {expect} =  require('@playwright/test')
class LoginPage
{
    constructor(page)
    {
        this.page=page
        this.signInText = this.page.getByText('Sign In', {exact:true})
        this.username= this.page.getByPlaceholder('Enter Email')
        this.password= this.page.getByPlaceholder('Enter Password')
        this.loginbutton= this.page.getByRole('button',{name:'Sign in'})
    }
    async verifySignInText(){
        await expect(this.signInText).toBeVisible()
    }
    async loginToApplication(un,pwd){
        await this.username.fill(un);
        await this.password.fill(pwd);
        await this.loginbutton.click();
    }
}
//export the LoginPage class so it can be used in other files
module.exports = LoginPage 