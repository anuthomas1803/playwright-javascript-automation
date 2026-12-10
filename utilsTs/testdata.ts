import { test } from "@playwright/test";
interface TestDataForOrder{
username: string;
password : string;
productName : string;
}
export const customtest= test.extend <{testDataForOrder:TestDataForOrder}>({    // a customtest is a subclass of test
  testDataForOrder : {
    username: "standard_user",
    password : "secret_sauce",
    productName : "Sauce Labs Backpack"
  }
})

//customtest variable is declared. test class is extended. 