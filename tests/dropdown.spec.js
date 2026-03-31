
const {test,expect} = require('@playwright/test');

test("Select values from dropdown",async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.locator("#state").selectOption({label:"Goa"})
    await page.waitForTimeout(3000)
    await page.locator('#state').selectOption({value:"Himachal Pradesh"})
    await page.waitForTimeout(3000)
    await page.locator('#state').selectOption({index:3})
    const values = await page.locator("#state").textContent()
    console.log("all dd values:", values)
    expect(values).toContain("Goa")
    expect(values.includes("Himachal Pradesh")).toBeTruthy()
    //Select hobbies which is multi dd
    await page.locator('#hobbies').selectOption(['Playing','Swimming'])
    await page.waitForTimeout(3000)
})