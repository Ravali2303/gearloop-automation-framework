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
await expect(page).toHaveTitle("Swag Labs");
})

test("verify invalid credentials",async({page})=>{
    await loginPage.login("standarduser","password");
    await expect(loginPage.Errormessage).toBeVisible();
   await expect(loginPage.Errormessage).toHaveText("Epic sadface: Username and password do not match any user in this service")
})

test("verify login with username whitespace",async({page})=>{
await loginPage.login("","secret_sauce");
await expect(loginPage.Errormessage).toHaveText("Epic sadface: Username is required");
})

test ("verify login with password whitespace",async({page})=>{
await loginPage.login("standard_user","");
await expect (loginPage.Errormessage).toHaveText("Epic sadface: Password is required");
})

test("verify the login with emptyspace on username field",async({page})=>{

 await loginPage.login("   standard_user   ","secret_sauce");
 await expect(loginPage.Errormessage).toHaveText("Epic sadface: Username and password do not match any user in this service");
 

})
test("verify the login with emptyspace on password field",async({page})=>{

 await loginPage.login("standard_user","secret_  sauce");
 await expect(loginPage.Errormessage).toHaveText("Epic sadface: Username and password do not match any user in this service");
 
})

test("Verify login fails after repeated invalid attempts",async({page})=>{

await loginPage.login("standard_user","secret_  sauce");
for(let i=0; i<5; i++)
{
await loginPage.login("standard_user","secret_  sauce");
await expect (loginPage.Errormessage).toHaveText("Epic sadface: Username and password do not match any user in this service")
}

})