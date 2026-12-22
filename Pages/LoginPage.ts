import {Page,Locator} from '@playwright/test'
import {Basepage} from './Basepage'

export class LoginPage extends Basepage {

    readonly userinput:Locator;
    readonly passwordinput:Locator;
    readonly loginbutton:Locator;
    readonly Errormessage:Locator;

 constructor(page:Page){

    super(page);


    this.userinput=page.locator("#user-name");
    this.passwordinput=page.locator("#password");
    this.loginbutton=page.locator("#login-button");
    this.Errormessage=page.locator("[data-test='error']");

    }

 async login(username:string,password:string){

  await this.userinput.fill(username);
  await this.passwordinput.fill(password);
  await this.loginbutton.click();


 }

 }  



  




