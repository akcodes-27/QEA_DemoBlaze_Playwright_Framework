exports.Utilities=
class Utilities
{
    constructor(page)
    {
        this.page = page;
    }
    //Screenshot for visible page 
    async takeScreenShotForVisiblePage(fileName)
    {
        await this.page.screenshot({path:`tests/screenshots/${fileName}.png`});
    }

    //Screenshot for particular element 
    async takeElementScreenShot(selector,fileName)
    {
        const element = this.page.locator(selector);
        await element.waitFor({ state:'visible'});
        await element.screenshot({path:`tests/screenshots/${fileName}.png`});
    }

    //handel simple alert
    async handleSimpleAlert()
    {
        this.page.on('dialog',async dialog=>
        {
            if(dialog.message().includes('Product added')){
            await dialog.accept();
            }
        })
    }
}