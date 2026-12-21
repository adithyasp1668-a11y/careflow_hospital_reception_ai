const mobile=require("../backend/network/mobile.js")
const assert=require('node:assert/strict')
const server=mobile.listen(null)
server.once('listening',async()=>{
 const now=Date.now
 try{
 const p={code:'test',job:'demo'}
 const {links}=await mobile.issue('demo',p)
 const url=new URL(links[0].url)
 const check=()=>fetch(url.origin+'/status',{method:'POST',headers:{'X-Pass':url.hash.slice(1)}})
 Date.now=()=>now()+1801000
 assert.equal((await check()).status,404)
 Date.now=now
 await mobile.issue('demo',p,true)
 assert.equal((await check()).status,404)
 assert.equal((await fetch(url.origin+'/api')).status,404)
 console.log('PASS expiration, revocation and staff API isolation')
 }finally{Date.now=now;server.close()}
})
