// Keep partial answers in the dialog only. Transmit once, on the last step.
;(()=>{
 const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
 const contact=$('#contact'),cinema=$('#cinema')
 const form=$('#leadForm'),personal=$('#personal'),business=$('#business'),send=$('#submitLead')
 const emailFallback=['usebylda.com','www.usebylda.com'].includes(location.hostname)
 const title=$('#leadTitle'),intro=$('#leadIntro'),info=$('#leadInfo'),error=$('#leadError')
 const back=$('#goBack'),done=$('#leadDone'),industry=form.elements.industry
 let widget=null
 async function verify(){
  if(!window.turnstile)await new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
   script.onload=resolve;script.onerror=reject
   document.head.append(script)
   setTimeout(reject,6500)
  })
  if(widget===null)widget=window.turnstile.render('#verify',{sitekey:'0x4AAAAAAERXEFkIi37wgHVG',appearance:'interaction-only',size:'flexible'})
  else window.turnstile.reset(widget)
 }
 let active=null,busy=false,step=1,source='Direct',requestId=''
 function updateIndustry(){
  const other=industry.value==='Other'
  $('#customIndustry').hidden=!other
  form.elements.custom.disabled=!other
 }
 industry.onchange=updateIndustry
 function show(n){
  step=n
  contact.dataset.step=String(n)
  contact.scrollTop=0
  error.textContent=''
  personal.disabled=personal.hidden=n!==1
  business.disabled=business.hidden=n!==2
  form.hidden=$('.steps').hidden=n===3
  done.hidden=n!==3
  $$('.steps span').forEach((el,i)=>el.setAttribute('aria-current',i+1===n?'step':'false'))
  title.textContent=n===1?'Request a demo':n===2?'About your team':active?'Request received':'Preview complete'
  intro.textContent=n===1?'Tell us how to reach you to arrange a walkthrough.':n===2?'We’ll use these details to tailor the demo to your team.':active?'Thanks for your interest in Bylda. We’ll email you to arrange a walkthrough.':'The form is in test mode. Your details weren’t sent or saved.'
  title.focus({preventScroll:true})
 }
 function updateMode(){
  info.textContent=active===null?'Checking availability…':active?'We’ll use these details to follow up on your request.':emailFallback?'Your email app will open. Review the draft and send it to hello@usebylda.com.':'Preview only. No details will be sent or saved.'
  send.textContent=busy?'Sending…':active===false?(emailFallback?'Open email draft ↗':'Finish preview →'):'Request a demo ↗'
  send.disabled=busy||active===null
  back.disabled=busy
 }
 async function openLead(place){
  if(cinema?.open||contact.open)return
  document.querySelector('#nav').classList.remove('open');$('#burger').ariaExpanded='false';$$('.drop button').forEach(b=>b.ariaExpanded='false')
  contact.showModal()
  if(cinema){overlay(true);syncClip();stopCall();onScroll()}else $('.example')?.pause()
  if(busy)return
  source=place
  if(step===3){form.reset();updateIndustry();requestId='';step=1}
  active=null
  show(step);updateMode()
  try{
   const r=await fetch('/api/contact',{cache:'no-store',signal:AbortSignal.timeout(5000)})
   if(!r.ok)throw Error()
   const mode=await r.json()
   if(mode.active&&mode.verify)await verify()
   active=mode.active===true
  }catch{active=false}
  updateMode()
 }
 $$('[data-contact]').forEach(btn=>btn.onclick=()=>openLead(btn.dataset.contact))
 $('#contact .closeLead').onclick=done.onclick=()=>contact.close()
 contact.onclick=e=>{if(e.target===contact)contact.close()}
 contact.onclose=()=>{
  if(location.hash==='#contact')history.replaceState(null,'',location.pathname+location.search)
  if(cinema){overlay(false);syncClip();onScroll()}
 }
 back.onclick=()=>show(1)
 form.oninput=()=>{requestId='';error.textContent=''}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(busy)return
  if(step===1){show(2);return}
  if(active===null||step!==2)return
  if(!active&&!emailFallback){form.reset();show(3);return}
  const field=name=>form.elements[name].value.trim()
  requestId ||= crypto.randomUUID()
  const payload={name:field('name'),email:field('email'),company:field('company'),size:field('size'),calls:field('calls'),industry:field('industry')==='Other'?field('custom'):field('industry'),website:field('website'),id:requestId,source,visit:window.byldaWaitlistAttribution}
  if(!active){
   const body=['I would like to arrange a Bylda demo.',payload.name,payload.email,payload.company,'Sales reps: '+payload.size,'Average calls per week: '+payload.calls,'Industry: '+payload.industry].join('\n')
   location.href='mailto:hello@usebylda.com?subject=Bylda%20demo%20request&body='+encodeURIComponent(body)
   return
  }
  if(widget!==null){
   payload.verification=window.turnstile.getResponse(widget)
   if(!payload.verification){error.textContent='Please wait for verification, then try again.';return}
  }
  busy=true;updateMode();business.disabled=true;error.textContent=''
  try{
   const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)})
   const result=await r.json()
   if(!r.ok||result.ok!==true||result.id!==requestId)throw Error()
   form.reset();if(cinema)dismissed=true;show(3)
  }catch{
   if(widget!==null)window.turnstile.reset(widget)
   business.disabled=false
   error.textContent='We couldn’t confirm delivery. Try again or email hello@usebylda.com.'
  }finally{busy=false;updateMode()}
 }
 function route(){if(location.hash==='#contact'||location.pathname==='/waitlist')openLead('Direct')}
 addEventListener('hashchange',route)
 route()
})()
