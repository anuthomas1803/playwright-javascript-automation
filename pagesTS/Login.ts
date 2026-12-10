import { Locator, Page } from "@playwright/test"

export class Login
{
    page:Page
    username:Locator
    password:Locator
    loginBtn:Locator

    constructor(page:Page){  
        this.page = page    // page variable creation
        this.username = page.locator("#user-name") //this keyword is to make it instance variable, so that it can be used throughout
        this.password = page.locator("#password")
        this.loginBtn = page.locator("#login-button")
    }
    async goto()
    {
     await this.page.goto("https://www.saucedemo.com/")
    }

    async validLogin(uname:string,pass:string)
    {
    await this.username.fill(uname)
    await this.password.fill(pass)
    await this.loginBtn.click()
    }
}
//module.exports = Login 


 // exported this file so that we need to import it later during class object creation 
 // eg : const login = new Login(page) 
// Here, all variable including page can be accessed only using 'this' keyword. 