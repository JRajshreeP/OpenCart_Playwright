import{Page,Locator} from '@playwright/test';
import {Homepage} from './HomePage'
export class LogoutPage
{
    private readonly page:Page;
    private readonly btncontinue:Locator;

    constructor(page:Page)
    {
        this.page= page;
        this.btncontinue = page.locator('.btn.btn-primary');
     
    }
    async clickonContinue():Promise<Homepage>
    {
        await this.btncontinue.click();
        return new Homepage(this.page);
    }

    async iscontinuebtnVisible():Promise<boolean>
    {
        return await this.btncontinue.isVisible();
    }
}