import { Locator, Page } from "@playwright/test";
import { Basepage } from "./Basepage";

export class CartPage extends Basepage {
  readonly productname: Locator;
  readonly price: Locator;
  readonly Removebutton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.productname = page.locator(".cart_item .inventory_item_name");
    this.price = page.locator(".cart_item .inventory_item_price");
    this.Removebutton = page.locator("#remove-sauce-labs-backpack");
    this.checkoutButton = page.locator("#checkout");
  }
}



