import {test,expect} from "@playwright/test"
test("amazonhomewithpage",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await expect(page).toHaveTitle(/Amazon.in/);
});

test("amazonhomewithbrowser", async({browser})=>{
    let context= await browser.newContext();
    let page= await context.newPage();
    await page.goto("https://www.amazon.in/");
});

