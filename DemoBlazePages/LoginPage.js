exports.LoginPage=
class LoginPage
{
    constructor(page)
    {
        this.page = page;
        this.loginLink = '#login2';
        this.usernameInput = '#loginusername';
        this.passwordInput = '#loginpassword';
        this.loginBtn = "//button[text()='Log in']";
    }

    async goToLoginPage()
    {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }
    async clickloginLink()
    {
        const loginLinkBtn = await this.page.locator(this.loginLink);
        await loginLinkBtn.click();
    }
    async fillLoginForm(username,password)
    {
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
    }
    async clickLoginBtn(){
        await this.page.locator(this.loginBtn).click();
    }
}