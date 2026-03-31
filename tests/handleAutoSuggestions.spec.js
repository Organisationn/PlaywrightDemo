const{test,expect} = require('@playwright/test')

test("verify auto suggestion", async function({page}){
    await page.goto("https://www.google.com/")
    await page.locator("textarea[name='q']").fill("Tara Maa")
    await page.waitForSelector("//li[@role='presentation']")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await page.waitForTimeout(3000)
})

test("Select specific suggestion using loop", async function({page}){
    await page.goto("https://www.google.com/")
    await page.locator("textarea[name='q']").fill("Mukesh Otwani")
    await page.waitForSelector("//li[@role='presentation']")
    
    const elements  = await page.$$("//li[@role='presentation']")
    for(let i=0;i<elements.length;i++){
        const text = elements[i].textContent()
        if(text.includes("github")){
            await elements[i].click()
            break
        }
    }
    await page.waitForTimeout(3000)
})