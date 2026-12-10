const config = ({
  testDir: "./tests",
  timeout:40*1000,    // maximum time allowed for a single test to complete.
expect:{
timeout:30*1000    //assertion error timeout
},
reporter:"html",
use:{
  browserName : "chromium",
  headless : false, // displays browser without adding --headed while executing
  screenshot :'on' ,
  video: 'on',
  trace :'on'
}
})
module.exports=config