import { Locator, Page } from "@playwright/test"

const { expect } = require("@playwright/test")

export class Cart // export in typeScript
{
  page:Page     // DataType required in typeScript
  item:Locator
  checkoutBtn :Locator

  constructor(page:Page) //datatype parameter should be declared
  {
   this.page = page
   this.item = page.locator(".inventory_item_name")
   this.checkoutBtn = page.locator("#checkout")
  }

async validateCart()
{
      await this.item.nth(0).waitFor()
      await expect(this.item.nth(0) ).toBeVisible()
}

async clickCheckout()
{
      await this.checkoutBtn.click() 
}
}
 //module.exports = Cart
