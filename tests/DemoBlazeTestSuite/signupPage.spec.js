import {test,expect,chromium} from '@playwright/test'
import { SignupPage } from '../../DemoBlazePages/signupPage'

test('SignupUser', async ({page})=>{
    
    const signup = new SignupPage(page);
    await signup.goToSignupPage();
    await signup.clickSignupLink();
    await page.waitForTimeout(3000);
    await signup.fillSignupForm('ak270903','test@123');
    await signup.clickSignupBtn();
})