import {test} from '@playwright/test';
import excel from 'exceljs';
import fs from 'fs';
import path from 'path';

// import dt from "../testdata/dataread.json";

test('readsingleexcel',()=>{
    let book=new excel.Workbook();
    book.xlsx.readFile()
    book.addWorksheet()
    book.getWorksheet().getRow().getCell().toString();
    book.getWorksheet().getRow().getCell().value;
    book.getWorksheet().actualColumnCount
    book.getWorksheet().actualRowCount
});

let datafile=fs.readFileSync(path.join(__dirname,'../testdata/dataread.json'));
let data=JSON.parse(datafile);
test("json",()=>{
    for(const d of data){
        console.log(d);
    }
})
 

