const {test,expect} = require('@playwright/test'); 

test.skip("MY first test",async ({page})=>{
    expect(12).toBe(12);
})

test.skip("My second test", async ({page})=>{
    expect(100).toBe(101);
})

test.skip("My third test", async ({page})=>{
    expect(2.0).toBe(2.0);
})

test.skip("My fourth test", async ({page})=>{
    expect("Jai Tara").toContain("Tara");
    expect(true).toBeTruthy();
})

test("My fifth test", async ({page})=>{
    expect(false).toBeFalsy();
})
test("My sixth test", async ({page})=>{
    expect("Jai Tara".includes("Tara")).toBeTruthy();
})