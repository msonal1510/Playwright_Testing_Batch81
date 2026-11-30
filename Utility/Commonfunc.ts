import { BaseClass } from "./Baseclass";

export class Commonfunc extends BaseClass{

    static async openApllication(url : string){
        await this.page.goto(url);
        console.log('Application opened');
    }

    static async waitstatment(time : number){
        await this.page.waitForTimeout(time);
        console.log(`waited for this much ${time}`)
    }
}