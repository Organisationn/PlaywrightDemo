const {expect} =  require('@playwright/test')
class LoginPage
{
    constructor(page)
    {
        this.page=page
        this.signInText = page.getByText('Sign In', {exact:true})
        this.username= page.getByPlaceholder('Enter Email')
        this.password= page.getByPlaceholder('Enter Password')
        this.loginbutton= page.getByRole('button',{name:'Sign in'})
    }
    async verifySignInText(){
        await expect(this.signInText).toBeVisible()
    }
    async loginToApplication(un,pwd){
        // await this.page.fill(this.username,un)
        // await this.page.fill(this.password,pwd)
        // await this.page.click(this.loginbutton)
        await this.username.fill(un);
        await this.password.fill(pwd);
        await this.loginbutton.click();
    }
}
//export the LoginPage class so it can be used in other files
module.exports = LoginPage 