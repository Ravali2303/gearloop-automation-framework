import{Locator, Page} from '@playwright/test';
import { Basepage } from './Basepage';
export class InventoryPage extends Basepage{

         PageTitle:Locator;
         CartIcon:Locator;
        Cartbadge:Locator;

        constructor(page:Page){
          super(page)
             this.PageTitle=page.locator(".title")
             this.CartIcon=page.locator(".shopping_cart_link");
             this.Cartbadge=page.locator(".shopping_cart_badge")

        }
  

}