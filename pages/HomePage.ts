import {Page,expect,Locator} from '@playwright/test';
export class Homepage
{
    private readonly page:Page;
    private readonly myaccount:Locator;
    private readonly register:Locator;
    private readonly login:Locator;
    private readonly searchbox:Locator;
    private readonly btnsearch:Locator;
    
    //locators
    //constructor
    //actions
    
    

    constructor(page:Page)
    {
        this.page=page;
       this.myaccount = page.locator("//span[text()='My Account']");
       this.register = page.locator("(//a[text()='Register'])[1]");
       this.login = page.locator("(//a[text()='Login'])[1]");
       this.searchbox = page.locator("//input[@placeholder='Search']");
       this.btnsearch =page.locator("//button[@class='btn btn-default btn-lg']")
    }
   
    // action
    // 1. check if home page exists
   async isHomepageExists()
   {
    let title:string = await this.page.title();
    if(title)
    {
        return true;
    }
    return false;
   }
   //2. click on register link if link is unable to click
   async clickMyAccount()
   {
   try {
     await  this.myaccount.click();
   } catch (error) {
    console.log(`Exception occured while clicking on my account : ${error}`);
    throw error;
   }}

  // click on login
     async clickLogin()
   {
    try{
        await this.login.click();
    }catch(error)
    {
        console.log(`Exception occured while login :${error}`);
        throw error;
    }
   }
 

// click on product
   async clickOnenterproduct(name:string)
   {
    try{
        await this.searchbox.fill(name);
    }catch(error)
    {
        console.log(`Exception occured during entering product : ${error}`);
        throw error;
    }
   }
   
   // click on register
   async clickononsearch()
   {
    try{
        await this.btnsearch.click();
    }catch(error)
    {
        console.log(`exception while clicking on search : ${error}`);
        throw error;
    }
   }

   // click on register
   async clickonregister()
   {
    try{
        await this.register.click();
    }catch(error){
        console.log(`Exception while clcking on register ${error}`);
        throw error;
    }
   }
   
  




   }




