import{test,expect} from "@playwright/test";
import { Homepage } from "../pages/HomePage";
import { Registrationpage } from "../pages/Registrationpage";
import { TestConfig } from "../test.config";
import { RandomDataUtil } from "../utils/randomDatagen";
import{Dataprovider} from '../utils/dataProviders'
import { Login } from "../pages/Loginpage";
import { MyAccountpage } from "../pages/MyAccountpage";

// Load json test data
const jsonpath ="testdata/logindata.json";
const jsondatatest = Dataprovider.getDatafromjson(jsonpath);

for(const data of jsondatatest)
{
    test(`Login test with json data :${data.testName} @datadriven`,async({page}) =>
    {
      const config = new TestConfig();
      await page.goto(config.appUrl);

      const homepage = new Homepage(page);
      await homepage.clickMyAccount();
      await homepage.clickLogin();

      const login = new Login(page);
      await login.entermail(data.email);
      await login.enterpassword(data.password);
     
      //if(data.expected.toLowerCase()==='success')
      if(data.expected==='success ')
        {
            const myaccountpage = new MyAccountpage(page);
            const islogged =await  myaccountpage.ispageExists();
           // expect(islogged).toBeTruthy();

        }
        else{
          const warnmsg =  await login.clickonwarning();
          expect(warnmsg).toBe("warning msg displayed ");
        }

    })
}