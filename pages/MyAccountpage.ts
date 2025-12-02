import {Page,Locator,expect } from "@playwright/test";
import { LogoutPage } from "./LogoutPage";
export class MyAccountpage
{
    private readonly page:Page;
 private readonly msgHeading:Locator;
 private readonly linklogout:Locator;

 constructor(page:Page)
 {
    this.page=page;
    this.msgHeading = page.locator('h2:has-text("My Account")');
    this.linklogout = page.locator("text='Logout'").nth(1);

 }

 async ispageExists():Promise<boolean>
 {
    try{
        const isvisible = await this.msgHeading.isVisible();
        return isvisible;
    }catch(error){
        console.log(`Error in checking my account heading visibility: ${error}`);
            return false;
    }
 }

  // Returns logout instance
 async  clickonLogout(): Promise<LogoutPage>
 {
    try{
        await this .linklogout.click();
        return new LogoutPage(this.page);
    }catch(error)
    {
        console.log(`Unable to click logout action : ${error}`);
        throw error;
    }
 }






}