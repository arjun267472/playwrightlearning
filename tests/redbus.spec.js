import {test,expect} from '@playwright/test';

test('redbus1',async({page})=>{
    await page.goto('https://www.redbus.in/',{waitUntil:'load'});
    const date =new Date().getDate()+7;
    await page.getByLabel(/Date of Journey/).click();
    await page.locator(`//span[.='${date}']`).click();
    await page.locator('#srcinput').fill('Bangalore');
    await page.locator(`//div[@aria-label="Bangalore" and .='Bangalore']`).click();
    await page.locator('#destinput').fill('Hyderabad');
    await page.locator(`//div[@aria-label="Hyderabad" and .='Hyderabad']`).click();
    await page.getByLabel(`Search buses`).click();
    await page.waitForLoadState("load");
    await page.waitForFunction(()=> {return document.readyState==='complete'});
    await page.waitForFunction(()=>{
       return document.querySelectorAll('ul[class="srpList__ind-search-styles-module-scss-EOdde"]>li div[class="rating___2f8ca2"]').length>1
    });
    const resrate=await page.locator(`//ul[@class="srpList__ind-search-styles-module-scss-EOdde"]/li/descendant::div[@class="rating___2f8ca2"]`).all();
    const restravel=await page.locator(`//ul[@class="srpList__ind-search-styles-module-scss-EOdde"]/li/descendant::div[@class="travelsName___023aae"]`).all();
    const restime= await page.locator(`//ul[@class="srpList__ind-search-styles-module-scss-EOdde"]/li/descendant::p[@class="boardingTime___38d269"]`).all();
    let max=0, maxindex=-1;  
    for(let r of resrate){
        let text=await r.textContent();
        let num=Number(text);
        if(num>max){
            max=num;
            maxindex=resrate.indexOf(r);
        }
    }
    console.log('Travels: '+await restravel[maxindex].textContent()+'\nRating: '+await resrate[maxindex].textContent()+'\nBoarding time: '+await restime[maxindex].textContent());
    await resrate[maxindex].click();
    let totalseatsxpath= `//span[contains(@aria-label,'Seat number')]`;
    await page.locator(totalseatsxpath).first().waitFor();
    let totalseatcount=(await page.locator(totalseatsxpath).all()).length;
    let soldcount=(await page.locator(`//span[contains(@aria-label,'Seat number')]/span[.='Sold']`).all()).length;
    let femalexpath=`//span[contains(@aria-label,'reserved for female') and not( contains(.,'Sold'))]`;
    let femalecount=(await page.locator(femalexpath).all()).length;
    let malexpath=`//span[contains(@aria-label,'reserved for male') and not( contains(.,'Sold'))]`;
    let malecount=(await page.locator(malexpath).all()).length;
    console.log(`Sold seats: ${soldcount}
Available seats: ${totalseatcount-soldcount}
Reserved(female): ${femalecount}
Reserved(Male): ${malecount}`);
});