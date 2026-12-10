import test from "@playwright/test";
import { PoManager } from "../pagesTS/PoManager";
import { customtest } from "../utilsTs/testdata";

const testdata=JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json")))
for(let data of testdata){
test(`end-to-end automation of shopping cart application using page object model in typeScript for the product ${data.productName}`,async({page})=>{
 const firstname = "Anumol"
 const lastname = "Thomas"
 const pincode = "673573"
 const pomanager=new PoManager(page) 
  
    //  const login = new Login(page) // login page object creation. Here we invoke Login constructor and passes 'page' variable
    const login=pomanager.getLogin()  
    await login.goto() // get the corresponding page object
   await login.validLogin(data.username,data.password)
  
   // const dashboard = new Dashboard(page) 
      const dashboard = pomanager.getDashboard()
      await dashboard.selectProduct(data.productName)
      await dashboard.moveToCart()
  
    //  const cart = new Cart(page)
      const cart=pomanager.getCart()
      await cart.validateCart()
      await cart.clickCheckout()
  
    //  const shipping = new ShippingDetails(page)
     const shipping =pomanager.getShippingDetails()
      await shipping.enterDetails(firstname,lastname,pincode) 
      await shipping.clickContinue()
     
   //   const summary = new Summary(page)
     const summary = pomanager.getSummary()
      await summary.verifySummary()
      await summary.clickFinsihandVerify()  
})}
//subclass 
customtest("customized testcase",async({page,testDataForOrder})=>{
const pomanager=new PoManager(page) 
  
    //  const login = new Login(page) // login page object creation. Here we invoke Login constructor and passes 'page' variable
    const login=pomanager.getLogin()  
    await login.goto() // get the corresponding page object
   await login.validLogin(testDataForOrder.username,testDataForOrder.password)
  
   // const dashboard = new Dashboard(page) 
      const dashboard = pomanager.getDashboard()
      await dashboard.selectProduct(testDataForOrder.productName)
      await dashboard.moveToCart()
  
    //  const cart = new Cart(page)
      const cart=pomanager.getCart()
      await cart.validateCart()
      await cart.clickCheckout()
    
})