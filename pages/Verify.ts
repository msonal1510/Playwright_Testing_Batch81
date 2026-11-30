import { BaseClass } from "../Utility/Baseclass";
import { expect, Expect } from "@playwright/test";

export class Verify extends BaseClass { 

    static async verifytitile(title :string){
            await expect(this.page).toHaveTitle(title);
            console.log('Title verified');
    }
}
