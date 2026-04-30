const { expect } = require("@playwright/test")

class HomePage{
    constructor(page){
        this.page=page
        this.manageOption = this.page.getByText('Manage',{exact:true})
        this.menu = this.page.locator('//img[@alt="menu"]')
        this.logOutButton = this.page.getByRole('button',{name:'Sign out'})
    }

    async verifyManageOption(){
        await expect(this.manageOption).toBeVisible()
    }

    async signOutFromApplication(){
        await this.menu.click()
        await this.logOutButton.click()
    }
}

module.exports = HomePage