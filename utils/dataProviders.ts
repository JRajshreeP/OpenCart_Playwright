import fs from 'fs';
import {parse} from 'csv-parse/sync';

export class Dataprovider{
 static getDatafromjson(filePath:string)
 {
    let data:any = JSON.parse(fs.readFileSync(filePath,'utf-8'));
    return data;
 }


 static getDatafromscv(filepath:string)
 {
    let data:any  = parse(fs.readFileSync(filepath),{columns:true,skip_empty_lines:true});
    return data;
 }
}