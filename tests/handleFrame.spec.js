const{test,expect} = require('@playwright/test')

test.skip("Handle Frames", async ({page}) => {
    await page.goto("https://docs.oracle.com/javase/8/docs/api/")
    // frameLocator() is the universal tool used to interact with both <frame> and <iframe> elements.
    const iframe = await page.frameLocator("//frame[@name='packageListFrame']")
    await iframe.locator("//a[text()='java.applet']").click()
    await page.pause()
})