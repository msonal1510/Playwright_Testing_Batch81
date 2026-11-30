import { BaseClass } from "../Utility/Baseclass";
import { Commonfunc } from "../Utility/Commonfunc";

export class Login extends BaseClass{
    // ************  object & elements of Login page

    static textbox_username = "//input[@name='txtUserName']";
    static textbox_password = "//input[@name='txtPassword']";
    static button_login = "//input[@name='Submit']";

    // ************ functions related to Login page
    static async login_application(username :string, password :string){
        await this.page.locator(this.textbox_username).fill(username);
        await this.page.locator(this.textbox_password).fill(password)
        await this.page.locator(this.button_login).click();
        console.log("Logged in successfully");
    }

}