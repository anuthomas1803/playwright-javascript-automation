const {test} = require("@playwright/test");
/* 
const Login = require("../pages/Login");
const { log } = require("node:console");
const Dashboard = require("../pages/Dashboard");
const Cart = require("../pages/Cart");
const ShippingDetails = require("../pages/ShippingDetails");
const Summary = require("../pages/Summary");
*/

const PoManager = require("../pages/PoManager");
const { customtest } = require("../utils/testdata");
const testData= JSON.parse(JSON.stringify(require('../utils/placeOrderTestData.json'))) // json parse >> access individual data
for(let data of testData) //array of objects hence for loop is used
{

const firstname = "Anumol"
const lastname = "Thomas"
const pincode = "673573"

// ${data.productName}`: individual test case appear. 
test(`End-to-End testing of shopping cart application using Page Object Mode ${data.productName}`,async({page})=>
{
    //const username = "standard_user"
    //const password = "secret_sauce"
    //const productName = "Sauce Labs Backpack"

   const pomanager=new PoManager(page)  // const objectName = new ClassName(parameter);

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

})
}
customtest("Customised test case", async({ page ,testDataForOrder}) =>{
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