const sheet='1gR96sZf8UB3XMA4fNzACAbjozj_E8STQ6wK176hI2U4'
const sizes=['1–5','6–10','11–25','26–50','51–100','101–250','251+']
const sources=['Header','Walkthrough','Footer','Prompt','Direct']
const clean=(value,limit)=>typeof value==='string' && value.trim().length<=limit && !/[\x00-\x1f\x7f]/.test(value)?value.trim():''
export function validate(data){
 const {size,source,id}=data
 const name=clean(data.name,120),email=clean(data.email,200),company=clean(data.company,160),industry=clean(data.industry,120)
 if(!name||!company||!industry||!/^\S+@[^\s@]+\.[^\s@]{2,}$/.test(email)||email.split('@').length!==2)return null
 if(!sizes.includes(size)||!sources.includes(source)||!/^\d{1,8}$/.test(clean(data.calls,8))||data.website)return null
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(clean(id,36)))return null
 return {name,email,company,size,calls:Number(data.calls),industry,source,id}
}
// Where the visit began, recorded by waitlist-attribution.js. Optional, and never blocks a request.
const visitLimits={landingPath:300,referrer:500,utmSource:160,utmMedium:160,utmCampaign:200}
export const attribution=visit=>Object.fromEntries(Object.entries(visitLimits).map(([k,n])=>[k,clean(visit?.[k],n)]))
export async function writeSheet(url,token,payload,post=fetch){
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)||token.length<32)throw Error('Invalid configuration')
 const r=await post(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,...payload}),signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error('Google unreachable')
 const data=await r.json()
 if(data.ok!==true||data.sheet!==sheet||(!payload.check&&data.id!==payload.row.id))throw Error('Write unconfirmed')
}

// Until the demo sheet's Apps Script is deployed, requests go to the waitlist sheet
// that api/waitlist.js already writes to, so none are lost.
async function writeWaitlist({SHEET_WEBHOOK_URL:url,SHEET_WEBHOOK_TOKEN:token},lead,post=fetch,visit={}){
 const text=v=>/^[=+@'\-]/.test(v)?"'"+v:v
 const row={submittedAt:new Date().toISOString(),name:text(lead.name),email:text(lead.email),company:text(lead.company),size:text(lead.size),industry:text(lead.industry),source:'Demo request / '+lead.source,note:'Average calls per week: '+lead.calls+'. Request '+lead.id}
 for(const [k,v] of Object.entries(visit))row[k]=text(v)
 const r=await post(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,row}),signal:AbortSignal.timeout(15000)})
 if(!r.ok||(await r.json()).ok!==true)throw Error('Waitlist write unconfirmed')
}
export async function deliver(env,row,post=fetch,visit){
 const waitlist=!!(env.SHEET_WEBHOOK_URL&&env.SHEET_WEBHOOK_TOKEN)
 if(env.BYLDA_DEMO_URL&&env.BYLDA_DEMO_KEY){
  try{return await writeSheet(env.BYLDA_DEMO_URL,env.BYLDA_DEMO_KEY,{row},post)}
  catch(e){console.error('[contact] demo sheet write failed:',e.message);if(!waitlist)throw e}
 }
 return writeWaitlist(env,row,post,visit)
}

export default async function contact(req,res){
 const env=process.env,secret=env.TURNSTILE_SECRET_KEY
 const active=!!(((env.BYLDA_DEMO_URL&&env.BYLDA_DEMO_KEY)||(env.SHEET_WEBHOOK_URL&&env.SHEET_WEBHOOK_TOKEN))&&secret&&env.VERCEL_ENV==='production')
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
  await deliver(env,row,fetch,attribution(req.body.visit))
  return res.status(200).json({ok:true,id:row.id})
 }catch(e){console.error('[contact]',e.message);return res.status(502).json({ok:false})}
}
