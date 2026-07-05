import { Utilities } from "./Utilities"
import { expect } from '@playwright/test'

exports.CartPage=
class CartPage
{
    constructor(page)
    {
        this.page = page;
        this.cartTabLocator = '#cartur';
        this.homeTabLocator = "//a[text()='Home ']";
        this.sumTotalCartPriceLocator = '#totalp';
    }

    async clickCartTab()
    {
        await this.page.locator(this.cartTabLocator).click();
    }
    async clickHomeTab()
    {
        await this.page.locator(this.homeTabLocator).click();
    }
    async verifyCartTotalPrice(expectedPrice)
    {   
        await this.page.waitForSelector(this.sumTotalCartPriceLocator);
        await expect(this.page.locator(this.sumTotalCartPriceLocator)).toHaveText(expectedPrice);
    }
}