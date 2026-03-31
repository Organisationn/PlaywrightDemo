const {test,expect} = require('@playwright/test')

test.use({viewport:{width:1920, height:1080}})

test("valid login", async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)
    await page.getByPlaceholder("Username").fill("Admin")
    await page.locator('input[name="password"]').fill("admin123")
    // await page.getByPlaceholder("Password").fill("admin123");
    await page.locator("//button[@type='submit']").click()
    await page.waitForTimeout(5000)
    await expect(page).toHaveURL(/dashboard/)
    //click on profile pic dd
    await page.getByAltText("profile picture").first().click()
    //click on logout
    await page.getByText("Logout").click()
    await expect(page).toHaveURL(/login/)
})