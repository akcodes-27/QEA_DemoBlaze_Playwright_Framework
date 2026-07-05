import { Utilities } from "./Utilities";
import {expect} from '@playwright/test'
exports.HomePage=
class HomePage
{
    constructor(page)
    {
        this.page = page;
        this.util = new Utilities(page);
        this.montiorTab = "//a[text()='Monitors']";
        this.montiorProductList = "//*[@id='tbodyid']/div/div/div/h4/a";
        this.addToCartBtn = "//a[text()='Add to cart']";
        this.cartTab = '#cartur'
        this.cartProductName = "(//div[@class='table-responsive']/table/tbody/tr/td)[2]";
        this.laptoTab = "//a[text()='Laptops']"
        this.laptopProductList = "//div[@id='tbodyid']/div/div/div/h4/a";
        this.nextPageBtn = "//button[@id='next2']";
        this.phoneTab = "//a[text()='Phones']";
        this.phoneProductList = "//div[@id='tbodyid']/div/div/div/h4/a";
    }

    async goToHomePage()
    {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }

    async clickMonitorTab()
    {
        await this.page.locator(this.montiorTab).click();
    }
    
    async addProductToCart(productName)
    {
        await this.page.waitForSelector(this.montiorProductList);
        const productList = await this.page.$$(this.montiorProductList);
        for(const product of productList){
           if(productName === await product.textContent()){
            await product.click();
            break;
           }
        }
        await this.page.locator(this.addToCartBtn).click();
        //await this.util.handleSimpleAlert();
    }

    async clickCartTab()
    {
        await this.page.locator(this.cartTab).click();
    }

    async verifyProductInCart(product)
    {
        await expect (this.page.locator(this.cartProductName)).toHaveText(product);
        await this.util.takeScreenShotForVisiblePage('ProductInCart');
    }

    async clickLaptopTab()
    {
        await this.page.locator(this.laptoTab).click();
    }

    async addLaptopToCart(laptopName)
    {
        let found = false;
        while(!found){
        await this.page.waitForSelector(this.laptopProductList);
        await this.page.locator(this.laptopProductList).first().waitFor();
        let laptopList = await this.page.$$(this.laptopProductList);
        for(const product of laptopList){
            const text = await product.textContent();
            if (text && laptopName === text.trim()) {
            await product.click();
            found = true;
            break;
            }


    }
        if (found) break;

            const nextBtn = this.page.locator(this.nextPageBtn);
            if (await nextBtn.isVisible()) {
            await nextBtn.waitFor({ state: 'visible' });
            await nextBtn.click();
            await this.page.waitForTimeout(1000);
        } else {
            console.log("Reached last page, product not found");
            break;
        }
      }  
      
        if (!found) {
        throw new Error("Laptop not found in any page");
        }
            await this.page.waitForSelector(this.addToCartBtn);
            await this.page.locator(this.addToCartBtn).click();
            //await this.util.handleSimpleAlert();
    }

    async clickPhoneTab()
    {
        await this.page.locator(this.phoneTab).click();
    }

    async addPhoneToCart(phoneName)
    {
        await this.page.waitForSelector(this.phoneProductList);
        const phoneList = await this.page.$$(this.phoneProductList);
        for(const product of phoneList){
            if(phoneName === await product.textContent()){
                await product.click();
                break;
            }
        }

        await this.page.locator(this.addToCartBtn).click();
        //await this.util.handleSimpleAlert();
    }
}