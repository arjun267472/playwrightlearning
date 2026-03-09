import {test,expect} from '@playwright/test';
test.fail("failannotation",async({page,browserName})=>{
    test.slow();
   await page.goto("https://www.amazon.in/");
   await console.log(browserName);
    // await console.log("xyz");
});

test.fixme("fixmeannotation",async()=>{
await console.log("xyz");
});

test.describe("group1",()=>{
    test("test1",()=>{
        console.log("test1");
    });
    test("test2",()=>{
        console.log("test2");
    });
});