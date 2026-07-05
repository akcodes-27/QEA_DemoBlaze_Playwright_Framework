import {test} from '@playwright/test'
import { HomePage } from '../../DemoBlazePages/HomePage'

test('AddLaptopToCart',async ({page})=>
{
    const home = new HomePage(page);
    await home.goToHomePage();
    await home.clickLaptopTab();
    const laptopName="MacBook air";
    await home.addLaptopToCart(laptopName);
    await home.clickCartTab();
    await home.verifyProductInCart(laptopName);
    await page.waitForTimeout(3000);
})