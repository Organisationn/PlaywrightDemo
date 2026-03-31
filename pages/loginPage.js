const {expect} =  require('@playwright/test')
class LoginPage
{
    constructor(page)
    {
        this.page=page
        this.signInText = '//h2[normalize-space()="Sign In"]'
        this.username='#email1'
        this.password='//input[@placeholder="Enter Password"]'
        this.loginbutton='//button[text()="Sign in"]'
    }
    async verifySignInText(){
        await expect(this.page.locator(this.signInText)).toBeVisible()
    }
    async loginToApplication(un,pwd){
        await this.page.fill(this.username,un)
        await this.page.fill(this.password,pwd)
        await this.page.click(this.loginbutton)
    }
}
//export the LoginPage class so it can be used in other files
module.exports = LoginPage 