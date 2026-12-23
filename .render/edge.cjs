module.exports=()=>require(process.env.APPDATA+'/npm/node_modules/playwright').chromium.launch({channel:'msedge'})
