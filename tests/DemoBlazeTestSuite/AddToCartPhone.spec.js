import{ test } from '@playwright/test'
import{ HomePage } from '../../DemoBlazePages/HomePage'

test('VerifyCartProducts',async ({page})=>
{
    const home = new HomePage(page);
    await home.goToHomePage();
    await home.clickPhoneTab();
    const phoneName = "Iphone 6 32gb";
    await home.addPhoneToCart(phoneName);
    await home.clickCartTab();
    await home.verifyProductInCart(phoneName);
    await page.waitForTimeout(5000);
})