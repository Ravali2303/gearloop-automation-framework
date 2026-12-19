import {test,expect} from '@playwright/test';
import {LoginPage} from '../../Pages/LoginPage';


//Declare loginpage object
let loginPage:LoginPage;

// Run before each test (beforeeach hook)
test.beforeEach(async({page})=>{
 loginPage = new LoginPage(page);
  await loginPage.navigate("https://www.saucedemo.com/");

})


test('verify the loginpage with valid credentials',async({page})=>{
await loginPage.login("standard_user","secret_sauce");
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})

test("verify invalid credentials",async({page})=>{

    
    await loginPage.login("standarduser","password");
    await expect(loginPage.Errormessage).toBeVisible();

})