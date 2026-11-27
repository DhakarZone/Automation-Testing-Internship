const { test,expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageAction.spec.js');
const {InfoAction} = require('../PageActions/InfoPageAction.spec.js');
const { info } = require('node:console');



    
test.describe('Info Tests', () => {
    test('Valid login test with Info Module without require values', async ({ page }) => {

    const loginActionRef = new LoginAction(page,expect);
    const infoActionRef = new InfoAction(page,expect)

try{

    await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginActionRef.enterusername('admin');
    await loginActionRef.waitforsometime(1000)
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.waitforsometime(1000)
    await loginActionRef.clickloginbutton();  
    await loginActionRef.waitforsometime(1000)

    await infoActionRef.gotoinfotab()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.gotopersonaldetailstab()
    await loginActionRef.waitforsometime(1000)
    
    await infoActionRef.employeefirstname("Vikash")
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.employeemiddlename("Singh")
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.employeelastname("Dhakar")
    await loginActionRef.waitforsometime(1000)
    
    await infoActionRef.enteremployeeid("1008")
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.enterotherid("68678")
    await loginActionRef.waitforsometime(1000)
    
    await infoActionRef.enterdrivinglicense("BP875AD651")
    await loginActionRef.waitforsometime(1000)
    
    await infoActionRef.selectdrivingexpiry()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.drivingexpiryeardropdown()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.drivingexpiryyear()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.drivingexpirymonthdropdown()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.drivingexpirymonth()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.drivingexpirydate()
    await loginActionRef.waitforsometime(1000)

    
    await infoActionRef.selectnatioanlitydropdown()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectnatioanlity()
    await loginActionRef.waitforsometime(1000)
    
    await infoActionRef.selectmaritalstatusdropdown()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectmaritalstatus()
    await loginActionRef.waitforsometime(1000)
   
    await infoActionRef.selectbirthdaycalender()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectbirthdayyeardropdown()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectbirthdayyear()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectbirthdaymonthdropdown()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectbirthdaymonth()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectbirthdaydate()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectgender()
    await loginActionRef.waitforsometime(1000)
    
    await infoActionRef.clicksavebutton()
    await infoActionRef.verifyupdatesuccessmessage()
    //await infoActionRef.verifyrequireddetails()


} finally{
    await loginActionRef.closebrowser();
}

  });
  
});


