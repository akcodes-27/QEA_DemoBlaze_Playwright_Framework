import { Utilities } from "./Utilities";
exports.SignupPage =
class SignupPage 
{
    constructor (page)
    {
        this.page = page;
        this.signupLink = '#signin2';
        this.usernameInput = '#sign-username';
        this.passwordInput = '#sign-password';
        this.signupBtn = "//button[text()='Sign up']";
        this.util = new Utilities(page);
    }


    async goToSignupPage()
    {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }
    async clickSignupLink()
    {
        const signupLinkBtn = await this.page.locator(this.signupLink);
        await signupLinkBtn.click();
    }
    async fillSignupForm(username,password)
    {
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.util.takeScreenShotForVisiblePage('SignupForm');
    }
    async clickSignupBtn()
    {
        await this.page.locator(this.signupBtn).click();
    }
}
 