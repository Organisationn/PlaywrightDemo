const {test,expect} = require('@playwright/test')

test.skip('Verify Error Message', async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.getByPlaceholder("Username").fill("Admin")
    await page.locator('input[name="password"]').fill("xyz")
    await page.locator("//button[@type='submit']").click()
    const errMessage = await page.locator("//p[contains(@class,'content-text')]").textContent()
    expect(errMessage).toBe("Invalid credentials")
    expect(errMessage).toContain("Invalid")
})