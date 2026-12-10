const Dashboard = require("./Dashboard");
const Cart = require("./Cart");
const ShippingDetails = require("./ShippingDetails");
const Summary = require("./Summary");
const Login = require("./Login");
// This class is created so that we can avoid separate object creations for each page

class PoManager {
    constructor(page){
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
module.exports =PoManager

