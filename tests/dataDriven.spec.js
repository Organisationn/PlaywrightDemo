const{test,expect} = require('@playwright/test')
const testdata = JSON.parse(JSON.stringify(require("../testlogin.json")))

test.describe("Data driven login test", function()
{
    for(const data of testdata)
    {
        test.describe(`Login with users ${data.id}`, function()
        {
            test("Login to application", async function({page}){
                await page.goto("https://freelance-learn-automation.vercel.app/login")
                await page.locator("//input[@id='email1']").fill(data.username)
                await page.waitForTimeout(3000)
                await page.locator("//input[@id='password1']").fill(data.password)
            })
        })
    }
})

