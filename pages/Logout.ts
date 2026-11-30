import { BaseClass } from "../Utility/Baseclass";

export class Logout extends BaseClass{
     // **** Element or Locator of this page
     static btn_logout = "//a[text()='Logout']";
 
     // *** function/method related to logout page

     static async logout_application(){
        await this.page.locator(this.btn_logout).click();
        console.log('Application closed');
     }

}

