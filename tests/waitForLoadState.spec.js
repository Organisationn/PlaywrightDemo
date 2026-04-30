const{test,expect} = require('@playwright/test')


test.skip('Working with load state', async ({page}) => {
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.getByText("New user? Signup").click()
    await page.waitForLoadState('networkidle')// wait until all netwrok calls are done
    const count = await page.locator("//input[@type='checkbox']").count()
    expect(count).toBe(10)
})