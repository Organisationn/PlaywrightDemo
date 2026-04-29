const {test,expect} = require('@playwright/test')
import LoginPage from '../pages/loginPage'
import HomePage from '../pages/homePage'
// const LoginPage =  require('../pages/loginPage') //either use import or require to import the LoginPage class
const testdata = JSON.parse(JSON.stringify(require('../testdata.json')))

test("Login to the application using POM", async ({page}) =>{
        await page.goto("https://freelance-learn-automation.vercel.app/login")
        const loginPage = new LoginPage(page)
        const homePage = new HomePage(page)
        await loginPage.loginToApplication(testdata.username,testdata.password)
        await homePage.verifyManageOption()
        await homePage.signOutFromApplication()
        await loginPage.verifySignInText()
})