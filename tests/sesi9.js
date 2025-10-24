import { Builder, By, until } from "selenium-webdriver";
import assert from "assert";

describe("Saucedemo testing", function () {
  let driver;

  it("Login ke Saucedemo", async function () {
    driver = await new Builder().forBrowser("chrome").build();

    await driver.get("https://www.saucedemo.com/");

    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");

    await driver.findElement(By.id("login-button")).click();

    await driver.wait(until.urlContains("inventory.html"), 5000);

    const currentUrl = await driver.getCurrentUrl();
    assert(
      currentUrl.includes("inventory.html"),
      "Login gagal — tidak diarahkan ke halaman inventory"
    );
    
    await driver.quit();
  });

  it("Sortir produk Z-A", async function () {
    driver = await new Builder().forBrowser("chrome").build();

    await driver.get("https://www.saucedemo.com/");
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce");
    await driver.findElement(By.id("login-button")).click();

    await driver.wait(until.urlContains("inventory.html"), 5000);

    const sortDropdown = await driver.findElement(By.className("product_sort_container"));
    await sortDropdown.sendKeys("Name (Z to A)");

    await driver.sleep(2000);

    const productElements = await driver.findElements(By.className("inventory_item_name"));
    const productNames = [];
    for (let el of productElements) {
      productNames.push(await el.getText());
    }

    const sortedNames = [...productNames].sort().reverse();

    assert.deepStrictEqual(
      productNames,
      sortedNames,
      "Produk tidak diurutkan dari Z ke A dengan benar"
    );
    await driver.quit();
  });
});