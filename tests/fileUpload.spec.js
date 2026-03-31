const {test,expect} = require('@playwright/test');

test('verify file upload', async function({page}){
    await  page.goto("https://the-internet.herokuapp.com/upload")
    //Below is path when file is present at your local
    // await page.locator("#file-upload").setInputFiles("C:\\Users\\Manorama\\OneDrive\\Documents\\InterviewQs.txt")
    //Below is path when file is present at your project folder
    await page.locator("#file-upload").setInputFiles(".//uploads//InterviewQs.txt")
    await page.waitForTimeout(2000)
    await page.locator("#file-submit").click()
    expect(await page.locator("//h3")).toHaveText("File Uploaded!")
})