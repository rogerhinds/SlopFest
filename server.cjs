const {randomBytes}=require('node:crypto')
const page=require('node:fs').readFileSync(__dirname+'/index.html')
const rooms=new Map()
for(let i=1;i<=3;i++){
 const code=randomBytes(4).toString('hex').toUpperCase()
 rooms.set(code,{i,players:new Map(),next:1})
 console.log('Class '+i+' • '+code)
}
require('node:http').createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 function reply(status,data={}){res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data))}
 if(req.method==='GET'&&req.url==='/offline.html'){res.writeHead(200,{'Content-Type':'text/html','Content-Disposition':'attachment; filename=SlopFest.html'});return res.end(page)}
 if(req.method==='GET'&&['/','/index.html'].includes(req.url.split('?')[0])){
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(page)}
 if(req.method!=='POST'||req.url!=='/festival-sync')return reply(404)
 const room=rooms.get(req.headers['x-festival'])
 if(!room)return reply(403)
 let body=''
 req.on('data',chunk=>{if(body.length<1024)body+=chunk})
 req.on('end',()=>{
 try{
 if(body.length>1024)return reply(400)
 const {key,x,y,colour,scores,wave,activity}=JSON.parse(body)
 const range=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n
 if(typeof key!=='string'||!/^[a-f0-9]{24}$/.test(key)||!range(x,800)||!range(y,440)||!range(colour,5)||!range(activity,10)||typeof wave!=='boolean'||!Array.isArray(scores)||scores.length!==10||!scores.every(v=>range(v,100)))return reply(400)
 const now=Date.now(),ps=room.players
 for(const [k,p] of ps)if(now-p.time>20000)ps.delete(k)
 if(ps.size>=40&&!ps.has(key))return reply(429)
 const id=ps.get(key)?.id||room.next++
 ps.set(key,{id,x,y,colour,score:scores.reduce((a,b)=>a+b,0),wave,activity,time:now})
 reply(200,{id,room:room.i,players:[...ps.values()]})
 }catch{reply(400)}
 })
}).listen(3000,'0.0.0.0',()=>console.log('SlopFest • port 3000'))
