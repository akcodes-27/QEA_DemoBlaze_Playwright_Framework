import {test,expect} from '@playwright/test'
import { LoginPage } from '../../DemoBlazePages/LoginPage'

test('LoginUser',async({page})=>
{

    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.clickloginLink();
    await login.fillLoginForm('ak270903','test@123');
    await login.clickLoginBtn();

})