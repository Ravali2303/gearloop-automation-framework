import {Page} from '@playwright/test'
export class Basepage{

   protected readonly page:Page;


constructor(page:Page){
  this.page=page;


}
 // reusable method
async navigate(url:string){
  await this.page.goto(url);
 
}



}