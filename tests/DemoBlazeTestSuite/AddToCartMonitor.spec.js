import {test,expect} from '@playwright/test'
import { HomePage } from '../../DemoBlazePages/HomePage'

test('AddMonitorToCart',async({page})=>
{
    const home = new HomePage(page);
    await home.goToHomePage();
    await home.clickMonitorTab();
    await home.addProductToCart("Apple monitor 24");
    await home.clickCartTab();
    await home.verifyProductInCart('Apple monitor 24');
    await page.waitForTimeout(3000);
})