import { BaseClass } from "../Utility/Baseclass";
import { Commonfunc } from "../Utility/Commonfunc";
import { Login } from "../pages/Login";
import { Logout } from "../pages/Logout";
import { Verify } from "../pages/Verify";
import {test} from '@playwright/test';
import * as xlsx from 'xlsx';

test('login_Logout',async({page})=>{

    BaseClass.page=page;
    //const workbook = xlsx.readFile("C:\\Users\\LENOVO\\Desktop\\Playwright Testing\\EmployeeData.xlsx");
   // const sheet = workbook.Sheets["Login Record"];
    //const data : any[] = xlsx.utils.sheet_to_json(sheet);
    
    //let uname = data[0].username;
    //let pwd = data[0].password;
    
    let uname = "sureshit";
    let pwd = "sureshit";
    await Commonfunc.openApllication('https://sureshitacademy.in/hrms/login.php');
    await Commonfunc.waitstatment(3000);
    await Login.login_application(uname,pwd);
    console.log('Login successfully');
    await Commonfunc.waitstatment(3000);
    await Verify.verifytitile('SureshIT');
    console.log('Title verified');
    await Commonfunc.waitstatment(3000);
    await Logout.logout_application();
    await Commonfunc.waitstatment(3000);
})
 