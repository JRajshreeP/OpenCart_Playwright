import {Locator,Page} from "@playwright/test";

export class Login
{
 private readonly page:Page;
 private readonly mail:Locator;
 private readonly password:Locator;
 private readonly loginclk:Locator;
 private readonly warning:Locator;

 constructor(page:Page)
 {
  this.page=page;
  this.mail= page.locator("#input-email");
  this.password=page.locator("#input-password");
  this.loginclk = page.locator("//input[@value='Login']");
  this.warning=page.locator(".alert ");

 }

 async entermail(email:string)
 {
    await this.mail.fill(email);
 }

 async enterpassword(passwordf:string)
 {
    await this.password.fill(passwordf);
 }

 async clickonlogin()
 {
    await this.loginclk.click();
 }

 async clickonwarning(): Promise<string | null>
 {
    return  ( this.warning.textContent());
 }



}