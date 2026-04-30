const {test,expect} = require('@playwright/test')

test.use({viewport:{width:1920, height:1080}})

test.skip("valid login", async ({page}) =>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)
    await page.getByPlaceholder("Username").fill("Admin")
    await page.locator('input[name="password"]').fill("admin123")
    // await page.getByPlaceholder("Password").fill("admin123");
    await page.locator("//button[@type='submit']").click()//default timeput for fill,click,hover etc is 30 seconds
    await page.waitForTimeout(5000)
    await expect(page).toHaveURL(/dashboard/)//default timeout for assertions is 5 seconds, we can change it by passing timeout in expect or we can change it globally in config file
    //click on profile pic dd
    await page.getByAltText("profile picture").first().click()
    //click on logout
    await page.getByText("Logout").click()
    await expect(page).toHaveURL(/login/)
})