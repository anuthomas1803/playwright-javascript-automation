import { Page } from "@playwright/test";
import { Login } from "./Login";
import { Dashboard } from "./Dashboard";
import { Cart } from "./Cart";
import { ShippingDetails } from "./ShippingDetails";
import Summary from "../pages/Summary";
/*
const Dashboard = require("./Dashboard");
const Cart = require("./Cart");
const ShippingDetails = require("./ShippingDetails");
const Summary = require("./Summary");
const Login = require("./Login");
*/
// This class is created so that we can avoid separate object creations for each page

export class PoManager {
    page:Page //select NOT from pages
    login:Login  //login variable of Login class
    dashboard:Dashboard
    cart:Cart
    shipping:ShippingDetails
    summary:Summary
     constructor(page:Page){
        this.page= page
        this.login= new Login(page)
        this.dashboard=new Dashboard(page)
        this.cart=new Cart(page)
        this.shipping=new ShippingDetails(page)
        this.summary= new Summary(page)
    }
     getLogin(){
        return this.login
    }
    getDashboard(){
        return this.dashboard
    }
 getCart(){
    return this.cart
}
getShippingDetails(){
    
    return this.shipping
}
getSummary(){
    
    return this.summary
}
}
//module.exports =PoManager

