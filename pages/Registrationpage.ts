import {Page,expect,Locator} from '@playwright/test';
export class Registrationpage
{
    //locators
  private readonly page:Page;
  private readonly firstname:Locator;
  private readonly lastname:Locator;
  private readonly email:Locator;
  private readonly telephone:Locator;
  private readonly password:Locator;
  private readonly confirmpass:Locator;
  private readonly policy:Locator;
  private readonly continuebt:Locator;
  private readonly confirmationMsg:Locator;

  // constuctor
  constructor(page:Page)
  {
    this.page=page;
   this.firstname = page.getByLabel('First Name');
   this.lastname = page.getByPlaceholder('Last Name', { exact: true });
   this.email = page.getByRole('textbox', { name: 'E-Mail' });
   this.telephone = page.getByLabel('Telephone', { exact: true });
   this.password = page.locator("#input-password");
   this.confirmpass =page.locator("#input-confirm");
   this.policy = page.getByRole('checkbox');
   this.continuebt = page.locator("//input[@value='Continue']");
   this.confirmationMsg = page.locator("//h1[text()='Your Account Has Been Created!']");

  }

  // actions
  // 1. set firstname 
  async setfirstName(fname:string): Promise<void>
  {
    await this.firstname.fill(fname);
  }

  //2. set lastname 
  async setlastname(lname:string) : Promise<void>
  {
    await this.lastname.fill(lname);
  }

   //3. set email
  async setemail(mail:string) : Promise<void>
  {
    await this.email.fill(mail);
  }

   //2. set phonenumber 
  async settelephone(phone:string) : Promise<void>
  {
    await this.telephone.fill(phone);
  }

   //2. set password 
  async setPassword(pass:string) : Promise<void>
  {
    await this.password.fill(pass);
  }
  
   //2. set confirm password
  async setConfirmpass(cpass:string) : Promise<void>
  {
    await this.confirmpass.fill(cpass);
  }

   //2. click policy
  async setpolicy() : Promise<void>
  {
    await this.policy.check();
  }

   //2. set continuebtn 
  async clickoncontinue() : Promise<void>
  {
    await this.continuebt.click();
  }

  // set confiramation msg
 // @returns Promise<string> --confirmation msg text
  async getconfirmationMsg() :Promise<string>
  {
    return await this.confirmationMsg.textContent() ?? ' ';
  }
}