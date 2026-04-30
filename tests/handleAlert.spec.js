const{test,expect} = require('@playwright/test')

test.skip("Handle alert", async ({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.waitForTimeout(2000)
    page.on("dialog", async (d)=>{//1st is event listener
        expect(d.type()).toContain("alert")
        expect(d.message()).toContain("I am a JS Alert")
        await d.accept()
    })
    await page.locator("//button[text()='Click for JS Alert']").click();//then event
})

test.skip("Handle confirm", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.waitForTimeout(2000)
    page.on("dialog", async (d)=>{
        expect(d.type()).toContain("confirm")
        expect(d.message()).toContain("I am a JS Confirm")
        await d.dismiss()
    })
    await page.locator("//button[text()='Click for JS Confirm']").click()
})

test.skip("Handle prompt", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.waitForTimeout(2000)
    page.on("dialog", async (d)=>{
        expect(d.type()).toContain("prompt")
        expect(d.message()).toContain("I am a JS prompt")
        await d.accept("Playwright")
    })
    await page.locator("//button[text()='Click for JS Prompt']").click()
})