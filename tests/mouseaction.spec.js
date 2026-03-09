import {test} from '@playwright/test';
test("ma",async({page})=>{
    await page.locator().click({modifiers:['Control']});
    await page.locator().click({button:'right'});
    await page.locator().dblclick({force:true});
    await page.locator().dispatchEvent('click');
})

test('customscroll',async({page})=>{
    await page.goto('https://www.amazon.in/');
    for(;;){
        if(await page.locator(`//h2[.='See personalized recommendations']`).isVisible()){
            break;
        }
        else{
            // await page.mouse.wheel(0,1000);
            await page.keyboard.press('ArrowDown');
        }
    }
});

test('scrollintoview',async({page})=>{
    await page.goto(`https://www.amazon.in/`);
    await page.locator(`//h2[.='See personalized recommendations']`).scrollIntoViewIfNeeded({timeout:20000});//only works for static DOM
});

test('dragdrop',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
    const box=await page.locator(`//div[.='Mobile Accessories']`).first().boundingBox();
    const ob=await page.locator(`//div[.='Mobile Charger']`);
    const src=await ob.boundingBox();
    await ob.hover();
    await page.mouse.down();
    const x= box.x+(box.width)/2
    await page.mouse.move(x,src.y+(src.height/2));
    await page.mouse.up();
    await page.waitForTimeout(3000);
});


