import OracleDB from "oracledb";
import { BaseClass } from "../Utility/Baseclass";
import { Commonfunc } from "../Utility/Commonfunc";
import { Login } from "../pages/Login";
import { Logout } from "../pages/Logout";
import { Verify } from "../pages/Verify";
import {test} from '@playwright/test';
import oracledb from 'oracledb';

test('login_Logout',async({page})=>{

    BaseClass.page=page;
  /* const dbconnection = await OracleDB.getConnection({
           user :"system",
           password : "admin",
           connectString : "192.168.1.40:1521/xe"
       });
   
         const result =await dbconnection.execute('select * from login');
         console.log(result);
         let dbusername ;
         let dbpassword ;
       for (let i = 0; i < result.rows.length; i++)
       {
           dbusername = result.rows[i][0];
           dbpassword = result.rows[i][1];
       }
           console.log(dbusername,dbpassword);
    */
    
    await Commonfunc.openApllication('https://sureshitacademy.in/hrms/login.php');
    await Commonfunc.waitstatment(3000);
    await Login.login_application("sureshit","sureshit");
    await Commonfunc.waitstatment(3000);
    await Verify.verifytitile('SureshIT');
    await Commonfunc.waitstatment(3000);
    await Logout.logout_application();
    await Commonfunc.waitstatment(3000);
})
 