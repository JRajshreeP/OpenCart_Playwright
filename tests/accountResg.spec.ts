

/* steps
1.Navigate to application link
2. Go to my acc and click register
3. Fill resigtrstion details
3. Agree policy 
5. validate confirmation msg */

import{test,expect} from "@playwright/test";
import { Homepage } from "../pages/HomePage";
import { Registrationpage } from "../pages/Registrationpage";
import { TestConfig } from "../test.config";
import { RandomDataUtil } from "../utils/randomDatagen";

let homePage:Homepage;
let regpage:Registrationpage; // Removed const declared globlly to access
let config:TestConfig;
test.beforeEach(async ({page}) =>
{
   //navigate to url --commn
    const config = new TestConfig();
    await page.goto(config.appUrl);

     //clicking on register
     homePage = new Homepage(page);

       //3. Fill resigtrstion details
     regpage = new Registrationpage(page);

})


test.afterEach(async ({page}) =>
{
    await page.waitForTimeout(2000);
  await page.close();
})

test('User Registration test ',async () =>
{
   
    await homePage.clickMyAccount();
    await homePage.clickonregister();

 
    await regpage.setfirstName(RandomDataUtil.getFirstname());
    await regpage.setlastname(RandomDataUtil.getlastName());
    await regpage.setemail(RandomDataUtil.getemail());
    await regpage.settelephone(RandomDataUtil.getphoneNum());

    const password = RandomDataUtil.getpassword();
    await regpage.setPassword(password);
    await regpage.setConfirmpass(password);

    await regpage.setpolicy();
    await regpage.clickoncontinue();

     const confirmMsg = await regpage.getconfirmationMsg();
    expect(confirmMsg).toContain('Your Account Has Been Created!');

    






})