import {test,chromium, webkit} from '@playwright/test';
test("setsize",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.setViewportSize({width:1000, height:500});
    await page.waitForTimeout(5000);
});

test("viewsize",async({page})=>{
        await page.goto("https://www.amazon.in/");
        const x= await page.viewportSize();
        console.log(x);
        await page.setViewportSize({width:1000, height:500});
        const y= await page.viewportSize();
        console.log(y);
});

test("titleurl",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(2000);
    console.log(await page.title());
    console.log(await page.url());
});

test("cookies",async({browser})=>{
    let context= await browser.newContext();
    let page= await context.newPage();
    await page.goto("https://www.google.com/");
    console.log(await context.cookies());
});

test("chromiumlaunch",async()=>{
    // let browser= await chromium.launch({channel:'msedge'});
    let browser= await webkit.launch();
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.google.com/");
});

test("screenshot",async({page})=>{
    await page.goto("https://www.google.com/");
    let time= Date.now();
    await page.screenshot({path:`screenshot/ss${time}.png`});
});

