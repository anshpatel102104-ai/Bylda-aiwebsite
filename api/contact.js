const sheet='1gR96sZf8UB3XMA4fNzACAbjozj_E8STQ6wK176hI2U4'
const sizes=['1–5','6–10','11–25','26–50','51–100','101–250','251+']
const sources=['Header','Walkthrough','Footer','Prompt','Direct']
const clean=(value,limit)=>typeof value==='string' && value.trim().length<=limit && !/[\x00-\x1f\x7f]/.test(value)?value.trim():''
function validate(data){
 const {size,source,id}=data
 const name=clean(data.name,120),email=clean(data.email,200),company=clean(data.company,160),industry=clean(data.industry,120)
 if(!name||!company||!industry||!/^\S+@[^\s@]+\.[^\s@]{2,}$/.test(email)||email.split('@').length!==2)return null
 if(!sizes.includes(size)||!sources.includes(source)||!/^\d{1,8}$/.test(clean(data.calls,8))||data.website)return null
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(clean(id,36)))return null
 return {name,email,company,size,calls:Number(data.calls),industry,source,id}
}
export async function writeSheet(url,token,payload,post=fetch){
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)||token.length<32)throw Error('Invalid configuration')
 const r=await post(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,...payload}),signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error('Google unreachable')
 const data=await r.json()
 if(data.ok!==true||data.sheet!==sheet||(!payload.check&&data.id!==payload.row.id))throw Error('Write unconfirmed')
}

export default async function contact(req,res){
 const {BYLDA_DEMO_URL:url,BYLDA_DEMO_KEY:key,TURNSTILE_SECRET_KEY:secret,VERCEL_ENV}=process.env
 const active=!!(url&&key&&secret&&VERCEL_ENV==='production')
 res.setHeader('Cache-Control','no-store')
 if(req.method==='GET')return res.status(200).json({active,verify:true})
 if(req.method!=='POST')return res.status(405).json({ok:false})
 if(!active)return res.status(503).json({ok:false})
 if(!req.headers['content-type']?.startsWith('application/json')||req.headers['sec-fetch-site']==='cross-site')return res.status(403).json({ok:false})
 const row=validate(req.body||{})
 const response=clean(req.body?.verification,2048)
 if(!row||!response)return res.status(400).json({ok:false})
 try{
  const check=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret,response}),signal:AbortSignal.timeout(7000)})
  const verdict=await check.json()
  if(!check.ok||!verdict.success||!['www.usebylda.com','usebylda.com'].includes(verdict.hostname))return res.status(403).json({ok:false})
  await writeSheet(url,key,{row})
  return res.status(200).json({ok:true,id:row.id})
 }catch{return res.status(502).json({ok:false})}
}
