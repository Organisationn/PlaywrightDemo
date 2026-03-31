const{test,expect} = require('@playwright/test')

test("Keyboard events in playwright", async function({page}){
    await page.goto("https://www.google.com/")
    await page.locator("textarea[name='q']").focus()
    await page.keyboard.type("Tara Maa!")
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.down("Shift")

    for(let i=0;i<3;i++){
        await page.keyboard.press("ArrowLeft")
    }
    await page.keyboard.up("Shift")//to  release the shift key
    await page.keyboard.press("Backspace")

    // await page.keyboard.press("Enter")
    // await page.keyboard.press("Control+A")
    // await page.keyboard.press("Control+C")
    // await page.keyboard.press("Backspace")
    // await page.keyboard.press("Control+V")

})