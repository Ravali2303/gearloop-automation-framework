import{test,expect} from "@playwright/test";
import { InventoryPage } from "../../Pages/InventoryPage";
import { LoginPage } from "../../Pages/LoginPage";

let inventorypage:InventoryPage

test.beforeEach(async({page})=>{

    let loginPage=new LoginPage(page)
    inventorypage=new InventoryPage(page)
    await loginPage.navigate("https://www.saucedemo.com/");
    await loginPage.login("standard_user","secret_sauce");

})
test("verify Inventory page is displayed ",async({page})=>{
 

    await expect(inventorypage.PageTitle).toHaveText("Products")

})

test("verify cart icons were displayed ",async({page})=>{

   await expect(inventorypage.CartIcon).toBeVisible();
   await expect(inventorypage.Cartbadge).toBeHidden();

})

test("verify all the products are displayed",async({page})=>{

let product=page.locator(".inventory_item");
   await  expect(product).toHaveCount(6);
 
//if we don't know the count.
for(let i=0;i< await product.count(); i++)

    await expect(product.nth(i)).toBeVisible();

})

test("verify products are added to the cart",async({page})=>{

await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
await expect(inventorypage.Cartbadge).toBeHidden();
await page.locator("#add-to-cart-sauce-labs-backpack").click();
await expect(inventorypage.Cartbadge).toBeVisible();
await expect(inventorypage.Cartbadge).toHaveText("1");
})

test("verify the sorting products by name&price",async({page})=>{

    await page.locator(".product_sort_container").selectOption("az");
    await expect(page.locator(".inventory_item_name ")).toHaveText(["Sauce Labs Backpack",
        "Sauce Labs Bike Light",
        "Sauce Labs Bolt T-Shirt",
        "Sauce Labs Fleece Jacket",
        "Sauce Labs Onesie",
        "Test.allTheThings() T-Shirt (Red)"]);
})

test("sort products by name Z to A", async ({ page }) => {
    await page.locator(".product_sort_container").selectOption("za");

    await expect(page.locator(".inventory_item_name")).toHaveText([
        "Test.allTheThings() T-Shirt (Red)",
        "Sauce Labs Onesie",
        "Sauce Labs Fleece Jacket",
        "Sauce Labs Bolt T-Shirt",
        "Sauce Labs Bike Light",
        "Sauce Labs Backpack",
    ]);
});

test("sort products by price low to high", async ({ page }) => {
    await page.locator(".product_sort_container").selectOption("lohi");

    await expect(page.locator(".inventory_item_price")).toHaveText([
        "$7.99",
        "$9.99",
        "$15.99",
        "$15.99",
        "$29.99",
        "$49.99",
    ]);
});

test("sort products by price high to low", async ({ page }) => {
    await page.locator(".product_sort_container").selectOption("hilo");

    await expect(page.locator(".inventory_item_price")).toHaveText([
        "$49.99",
        "$29.99",
        "$15.99",
        "$15.99",
        "$9.99",
        "$7.99",
    ]);
});