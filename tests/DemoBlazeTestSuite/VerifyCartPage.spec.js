import { HomePage } from '../../DemoBlazePages/HomePage'
import { CartPage } from '../../DemoBlazePages/CartPage'
import {test} from '@playwright/test'

test('VerifyCartProducts',async ({page})=>
{
    
    const home = new HomePage(page);
    const cart = new CartPage(page);
    await home.goToHomePage();

    await home.clickPhoneTab();
    const phoneName = "Iphone 6 32gb";
    await home.addPhoneToCart(phoneName);
    //await cart.clickHomeTab();

    // await home.clickLaptopTab();
    // const laptopName = "MacBook air"
    // await home.addLaptopToCart(laptopName);
    // await cart.clickHomeTab();

    // await home.clickMonitorTab();
    // const monitorName = "Apple monitor 24";
    // await home.addProductToCart(monitorName);

    await cart.clickCartTab();
    const expectedPrice = "790";
    await cart.verifyCartTotalPrice(expectedPrice);
    await page.waitForTimeout(10000);
})