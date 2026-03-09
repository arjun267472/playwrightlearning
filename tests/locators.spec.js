import {test,expect} from '@playwright/test';
test("cssSelector",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator("#username").fill("student");
    await page.locator("input[name='password']").fill("Password123");
    await page.locator(".btn").click();
    let text= await page.locator("//h1[.='Logged In Successfully']");
    await expect(text).toBeVisible();
});

test("getbylabel",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    // await page.getByLabel("Email:").fill("aa@gmail.com");
    await page.getByLabel("Email",{exact:false}).fill("aa@gmail.com");//no need for exact text
    await page.waitForTimeout(3000);
});

test("getbyplaceholder",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    await page.getByPlaceholder("Search",{exact:false}).fill("xyz");
    await page.waitForTimeout(3000);
});

test("getbytext",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    let element=await page.getByText("Electronics");
    await expect(element).toBeEnabled();
    await element.click();
    // let text = await page.getByText('Electronics');
    // await expect(text).toBeVisible();
});

test("getbyalttext",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    let x=await page.getByAltText('nopCommerce',{exact:false});
    await expect(x).toBeVisible();
});


test("getbytitle",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/");
    await page.getByTitle("Build your own computer",{exact:false}).first().click();
});

test("getbyrole",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/electronics");
    await page.getByRole("link",{name:'Camera & photo'}).nth(1).click();
});

test("getbytestid",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByTestId("username").fill("xyz");
    await page.pause(3000);
});

test("waitforall",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
    await page.locator("//select[@id='select3']").click();
    await page.locator("//select[@id='select3']/option").first().waitFor();
    let x=await page.locator("//select[@id='select3']/option").all();
    await console.log(x);
});

test("explicitwaittext",async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.locator("#twotabsearchtextbox").fill("shoes");
    await page.locator('//div[@role="button"]',{hasText:'stylish nike'}).waitFor({timeout:5000});
    let x= await page.locator('//div[@role="button"]').allTextContents();
    console.log(x);
});

test("waitforselector",async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.locator("#twotabsearchtextbox").fill("shoes");
    await page.waitForSelector(`//div[@role="button" and contains(.,'stylish nike')]`,{state:'visible',timeout:5000});
    let x= await page.locator('//div[@role="button"]').allTextContents();
    console.log(x);
});

test("waitforurl",async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.click("#nav-cart");
    await page.waitForURL("https://www.amazon.in/gp/cart/view.html?ref_=nav_cart",{timeout:5000,state:'load'});
});

test("waitforloadstate",async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.click("#nav-cart");
    await page.waitForLoadState('networkidle',{timeout:10000});
});

test("waitforevent",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/fileUpload?sublist=0");
    const [response] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.click('#resume')
    ]);
    console.log(response);
});

test('waitforfunction',async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.waitForFunction(()=> {return document.readyState==='complete'});
    await page.locator('#twotabsearchtextbox').fill('hp laptops');
    await page.waitForFunction(()=>{
       return document.querySelectorAll('.s-suggestion-container').length>1
    });
    const x=await page.locator(`//div[@class="s-suggestion-container"]`).allTextContents();
    console.log(x);
});