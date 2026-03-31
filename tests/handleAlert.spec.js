const{test,expect} = require('@playwright/test')

test("Handle alert", async function({page}){
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.waitForTimeout(2000)
    page.on("dialog", async (d)=>{
        expect(d.type()).toContain("alert")
        expect(d.message()).toContain("I am a JS Alert")
        await d.accept()
    })
    await page.locator("//button[text()='Click for JS Alert']").click()
})

test("Handle confirm", async function({page}){
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.waitForTimeout(2000)
    page.on("dialog", async (d)=>{
        expect(d.type()).toContain("confirm")
        expect(d.message()).toContain("I am a JS Confirm")
        await d.dismiss()
    })
    await page.locator("//button[text()='Click for JS Confirm']").click()
})

test("Handle prompt", async function({page}){
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.waitForTimeout(2000)
    page.on("dialog", async (d)=>{
        expect(d.type()).toContain("prompt")
        expect(d.message()).toContain("I am a JS prompt")
        await d.accept("Playwright")
    })
    await page.locator("//button[text()='Click for JS Prompt']").click()
})