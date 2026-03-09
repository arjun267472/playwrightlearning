import {test,expect} from '@playwright/test';
test('childtab',async({page})=>{
    await page.goto('https://www.redbus.in/',{waitUntil:'load'});
    const [page2] =await Promise.all([
        page.waitForEvent("popup"),
        page.click(`//a[.='Help']`)
    ]);
    await page2.waitForLoadState();
    const frame1=await page2.frame({url:/redbus\.in\/help?/});
    await frame1.getByRole('button',{name:'Login to your account'}).click();
    // let fr=await page2.frames();
    // for(const f of fr){
    //     if((/login/i).test(await f.title())){
    //         await f.getByRole('button',{name:'Login to your account'}).click();
    //         break;
    //     }
    // } 
});

test('alerts',async({page})=>{
    await page.goto(`https://testautomationpractice.blogspot.com/`,{waitUntil:'load'});
    await page.once('dialog',(dialog)=>{ 
        // dialog.type()
        // dialog.defaultValue
        console.log(dialog.message());
        dialog.accept()});
    await page.getByText(`Simple Alert`).click();
    await page.once('dialog',dialog=> {console.log(dialog.message()); dialog.dismiss();});
    await page.getByText(`Confirmation Alert`).click();
    await page.once('dialog',dialog=>{console.log(dialog.message()); dialog.accept('holy see');});
    await page.getByText(`Prompt Alert`).click();
    await expect(page.locator('#demo')).toContainText('holy see');
});

test('notification',async({browser})=>{
    let context=await browser.newContext({permissions:['notifications']});
    let page=await context.newPage();
    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0');
    await page.click('#browNotButton');
    let result=await page.evaluate(()=> {return Notification.requestPermission()});
    console.log(result);
    // context.clearPermissions()
});

test('upload',async({page})=>{
    
})