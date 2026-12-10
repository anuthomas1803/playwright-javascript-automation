const { test } = require("@playwright/test");

exports.customtest= test.extend({    // a customtest is a subclass of test
  testDataForOrder : {
    username: "standard_user",
    password : "secret_sauce",
    productName : "Sauce Labs Backpack"
  }
})

//customtest variable is declared. test class is extended.So, custom fixture can be used in test class 
//test.extend() is primarily used for implementing custom fixtures in Playwright. These fixtures can then be accessed directly as parameters inside our test functions