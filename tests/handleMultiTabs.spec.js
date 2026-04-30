const{test,expect} = require('@playwright/test')

test.skip("Working with multiple tabs", async ({browser}) =>{
    const context = await  browser.newContext();
    const page = await context.newPage();//within context we can have multiple pages. SO, we created  our 1st page
    await page.goto("https://freelance-learn-automation.vercel.app/login");

    // context.waitForEvent("page"): This is a promise that stays "pending" until a new tab or window opens. It is the "listener" 
    // for the new page.page.locator(...).click(): This is a promise that resolves once the click action is successfully performed on the Facebook link.
    const [newPage] = await Promise.all
    (
        [
            context.waitForEvent("page"),
            page.locator("(//a[contains(@href,'facebook')])[1]").click()//once both these promises are resolved it will return array of promises
            //we want new page to be loaded after we click the facebook link

        ]
    )
    await newPage.locator("(//input[@name='email'])[2]").fill("mukesh@gmail.com")
    await newPage.close()//the new page will be closed
    //to perform action on parent tab use page and to perform action on child tab use newPage
    await page.locator('#email1').fill("admin@email.com")
    await page.waitForTimeout(3000)
})