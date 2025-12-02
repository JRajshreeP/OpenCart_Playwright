import{test,expect} from "@playwright/test";
import { Login } from "../pages/Loginpage";
import { Homepage } from "../pages/HomePage";
import { TestConfig } from "../test.config";
import{MyAccountpage} from "../pages/MyAccountpage"


 
let login :Login;
let homepage :  Homepage;
let config:TestConfig;
let myaccountpage:MyAccountpage;

test.beforeEach(async({page}) =>
{
    config= new TestConfig();
    await page.goto(config.appUrl);
 
    // Initialises page objects
    homepage= new Homepage(page);
    login= new Login(page);
    myaccountpage= new MyAccountpage(page);
    
})

  test('User login test @master @sanity @regression',async() =>
{
  await homepage.clickMyAccount();
  await homepage.clickLogin();

  // enter valid credentials
  await login.entermail(config.email);
  await login.enterpassword(config.password);
  await login.clickonlogin();

  //verification

 const islogged = await myaccountpage.ispageExists();
  //expect(islogged).toBeTruthy();


})



