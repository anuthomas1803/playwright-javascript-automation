import { devices } from "@playwright/test"

const config = ({
  testDir: "./tests",
  retries:1,
  timeout:40*1000,  
  workers:2,       //error result after the given time
expect:{
timeout:30*1000    //assertion error timeout
},
reporter:"html",
projects:[
  {
    name:'safari',
use:{
  browserName : 'webkit',
  headless : true, // displays browser without adding --headed while executing
  screenshot :'only-on-failure',
  video: 'on',
  trace :'on'
} 
},
 {
    name:'chrome',
use:{
  browserName : 'chromium',
  headless : false, 
  screenshot :'on',
  video: 'on',
  trace :'on',
  //viewport:{width:720,height:720},
  //...devices['iPhone 11'],
  ignoreHttpsErrors :true, //to ignore ssl errors
  permissions :['geolocation'] //allows the site to know our location
} 
}
]
})
module.exports=config

//npx playwright test clientapp.spec.js --config playwright.config1.js