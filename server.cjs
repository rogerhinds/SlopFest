const code=require('node:crypto').randomBytes(4).toString('hex').toUpperCase()
const page=require('node:fs').readFileSync(__dirname+'/index.html')
const players=new Map()
let nextNumber=1
require('node:http').createServer((req,res)=>{
 if(req.method==='GET'&&req.url.split('?')[0]==='/'){
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
 return res.end(page)}
 sync(req,res,()=>{res.writeHead(404);res.end()})
}).listen(3000,'0.0.0.0',()=>console.log('SlopFest | Port 3000 | Class code '+code))
function sync(req,res,next) {
  if(req.url.split('?')[0] !== '/festival-sync') return next()
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','application/json')
  function fail(code){res.statusCode=code;res.end('{}')}
  if(req.method!=="POST"||req.headers["x-festival"]!==code)return fail(403)
  const q=new URL(req.url,'http://localhost').searchParams
  const key=q.get('key'), x=Number(q.get('x')), y=Number(q.get('y')), waves=Number(q.get('waves'))
  if(!/^[a-f0-9]{24}$/.test(key||'')||![x,y,waves].every(Number.isSafeInteger)||x<8||x>312||y<53||y>152||waves<0) return fail(400)
  const now=Date.now()
  for(const [id,p] of players) if(now-p.time>6000) players.delete(id)
  if(players.size>=40&&!players.has(key)) return fail(429)
  const id=players.get(key)?.id||nextNumber++
  players.set(key,{id,x,y,waves,time:now})
  res.end(JSON.stringify({id,players:[...players.values()]}))
}
