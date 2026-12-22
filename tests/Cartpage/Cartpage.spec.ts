import { expect, test } from "@playwright/test";
import { CartPage } from "../../Pages/CartPage";
import { InventoryPage } from "../../Pages/InventoryPage";
import { LoginPage } from "../../Pages/LoginPage";

let cartpage: CartPage;
let inventorypage: InventoryPage;

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  cartpage = new CartPage(page);
  inventorypage = new InventoryPage(page);

  await loginPage.navigate("https://www.saucedemo.com/");
  await loginPage.login("standard_user", "secret_sauce");
});

test("verify products in the cart", async ({ page }) => {
  await page.locator("#add-to-cart-sauce-labs-backpack").click();
  await inventorypage.CartIcon.click();

  await expect(cartpage.productname).toHaveText("Sauce Labs Backpack");
  await expect(cartpage.price).toHaveText("$29.99");
  await expect(cartpage.Removebutton).toBeVisible();
});

test("verify the title on the cart page", async ({ page }) => {
  await inventorypage.CartIcon.click();

  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.locator(".title")).toHaveText("Your Cart");
});

test("verify multiple products are added to the cart", async ({ page }) => {
  await page.locator("#add-to-cart-sauce-labs-backpack").click();
  await page.locator("#add-to-cart-sauce-labs-bike-light").click();

  await expect(inventorypage.Cartbadge).toHaveText("2");

  await inventorypage.CartIcon.click();
  await expect(cartpage.productname).toHaveText([
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light",
  ]);
  await expect(cartpage.price).toHaveCount(2);
});
