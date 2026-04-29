const { expect } = require("@playwright/test")

class HomePage{
    constructor(page){
        this.page=page
        // this.manageOption = '//span[normalize-space()="Manage"]'
        this.manageOption = page.getByText('Manage',{exact:true})
        this.menu = '//img[@alt="menu"]'
        // this.logOutButton = '//button[normalize-space()="Sign out"]'
        this.logOutButton = page.getByRole('button',{name:'Sign out'})
    }

    async verifyManageOption(){
        await expect(this.manageOption).toBeVisible()
    }

    async signOutFromApplication(){
        await this.page.click(this.menu)
        await this.logOutButton.click()
    }
}

module.exports = HomePage