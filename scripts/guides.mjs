/**
 * Lays the campaign homepage, the page system and the guides over dist/.
 *
 * Every public URL is written here through one shell (site/shell.mjs):
 *  - site/pages.mjs      product, audience and category pages
 *  - the `guides` list   practical guides, plus the templates in site/guide-extras.mjs
 *  - everything else     existing editorial pages, whose <article> is carried over
 */
import {readFile,writeFile,cp,rm,readdir} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {page,crumbs,origin,esc} from './site/shell.mjs'
import {pages,faqs,additions} from './site/pages.mjs'
import {extras} from './site/guide-extras.mjs'
const today='2026-12-23'
const guides=[
['sales-call-scorecard','Sales call scorecard template','Score a discovery call with four observable behaviors. Use the same evidence to compare two reviews and agree on a coaching priority.','finding','“We need to get everyone switched before July.”','Try scoring the response. Did the rep ask why July matters, confirm who owns the migration and agree on a next step?',[
['Define the four checks','Did the rep ask about the current process? Confirm the cost of leaving it alone? Explore the buyer’s concern? Agree on an owner and date for the next step? Save the timestamp beside each answer.'],
['Separate missed chances from missing evidence','Mark each check Yes, No or No opportunity. If a buyer never raises a concern, exclude that check. Two Yes marks and one No across three eligible checks gives 2/3. Keep the fraction beside the score.'],
['Calibrate with another manager','Review the same call separately. Compare the exact words behind any disagreement. If one reviewer counted “I’ll email you” as a next step, revisit the owner and date rule before rating another rep.']],'ai-sales-call-analysis'],
['objection-handling','How to handle sales objections','Practice responses to price, timing and approval objections. Each example includes a question that lets the buyer explain what is blocking the decision.','practice','“That’s more than we budgeted.”','Ask “Which part puts us over budget, the initial setup or the ongoing cost?” Wait for the answer before discussing a discount.',[
['When timing is the issue','“We can’t start this quarter.” Ask what changes next quarter. A busy implementation team may need a phased rollout. A frozen budget may call for a specific date to revisit the decision.'],
['When another person decides','“I have to get approval.” Ask what the approver will need to see. Offer a short cost breakdown or a rollout outline depending on the answer, and ask who should receive it.'],
['When the buyer declines','If the buyer says they are not interested, respect that choice. If they invite a future conversation, agree on a reason and date. Check later calls for whether the rep clarified the objection before responding.']],'ai-sales-coaching'],
['discovery-calls','Discovery call questions for B2B sales','Run a focused first call with questions about workflow, impact, decision criteria and next steps. See how to follow up on a vague answer.','playback','“The reporting process takes too long.”','Try “Can you walk me through the last time you built that report?” The answer gives you an actual workflow to explore.',[
['Open with a recent example','Ask “What prompted you to look at this now?” Then ask who handled the last request, where it got stuck and what happened next. Follow the thread the buyer gives you.'],
['Quantify impact with the buyer','Ask “How often does that happen?” and “Who has to wait?” If the buyer estimates three hours each Friday, repeat that estimate back before using it in a business case.'],
['Close the loop','Ask “If we fix that bottleneck, what would your team need to see in a demo?” Write down the success criterion in their words. Confirm who needs to attend and agree on a date.']],'ai-sales-call-analysis'],
['sales-coaching-plan','A four-week sales coaching plan','Build a weekly coaching plan around one behavior, rehearse it with a rep and review later calls using a consistent definition.','change','“I jump into the pitch when a buyer mentions cost.”','Set one practice goal. Ask a clarifying question before proposing a price change.',[
['Week 1 · Collect a baseline','Choose five similar calls. Count calls where the buyer raised a price concern and note whether the rep explored it first. If only one qualifies, collect more examples before drawing conclusions.'],
['Week 2 · Practice one change','Have the rep replay one missed exchange. Take the buyer role twice, first with a cash flow problem and then with a competing quote. Ask which question helped distinguish them.'],
['Weeks 3 and 4 · Review and adapt','During week three, ask the rep to flag two attempts. In week four, compare all eligible calls with the baseline. If questions increased but buyers gave brief answers, work next on the pause after asking.']],'ai-sales-coaching'],
['sales-one-on-one','Sales one-on-one meeting agenda','Use this 25-minute agenda for a manager and rep to review a call, practice a better response and agree on a follow-up.','team','“Which moment would you like to try again?”','Ask the rep to choose the exchange. Give them the first pass at identifying what the buyer needed.',[
['Minutes 0–5 · Check the last commitment','Open the prior meeting note. Ask where the rep tried the agreed behavior and what happened. If there was no suitable opportunity, keep that separate from a missed attempt.'],
['Minutes 5–15 · Review one exchange','Play the buyer’s words and stop before the reply. Ask what the buyer seems to be deciding. Listen to the reply together, then ask what changed in the next buyer turn.'],
['Minutes 15–25 · Rehearse and record','Trade roles and rehearse two responses. Write a commitment that names the trigger, the action and the review date. For example, at the next timing objection, ask what drives the deadline. Check in on Friday.']],'for-sales-managers'],
['talk-to-listen-ratio','Talk-to-listen ratio on sales calls','Calculate rep talk share, compare similar calls and identify when a long explanation crowded out a buyer’s response.','change','A rep speaks for 12 minutes. The buyer speaks for 8.','The split is 60:40. Rep talk share is 12 divided by 20, or 60%. Exclude silence and use the same overlap rule each time.',[
['Choose a comparable group','Separate discovery calls from technical demonstrations. A rep presenting a workflow will often speak for longer. For group calls, decide whether you are comparing one rep or the entire selling team with the buyers.'],
['Listen around the longest turn','Find the question immediately before the explanation. Did the buyer ask for a walkthrough, or was the rep filling a pause? A single percentage cannot distinguish those situations.'],
['Test one adjustment','Try one short answer followed by “Which part should we dig into?” On the next few comparable calls check whether the buyer described a need in more detail. Keep the sample size visible.']],'sales-performance-analytics'],
['cold-call-opening','Cold call opening lines and follow-ups','Try three permission-based cold call openers for a busy prospect, a referral and a first conversation about a specific workflow.','hero','“Hi Lee, it’s Sam from North. May I take 20 seconds to explain why I called?”','Use your real name, company and reason. If the prospect agrees, keep the promise and make room for their response.',[
['When time is short','“Is there a better time, or would you prefer I leave it here?” If they choose another time, confirm the time zone. If they decline, end the call and respect any request to stop contact.'],
['When a colleague referred you','With permission, name the colleague and the specific topic. “Alex suggested I ask you how new reps get feedback. Is that something you own?” Avoid implying an endorsement.'],
['When you know the workflow','“I saw your team is hiring account executives. How are you reviewing their first calls?” Use a verified observation. Afterward, note which opener led to a useful answer and compare similar audiences.']],'for-sales-reps']
]
const names=Object.fromEntries([...pages.map(p=>[p.path,p.name]),...guides.map(g=>['/'+g[0],g[1]]),
 ['/security','Security'],['/product','Product overview'],['/how-it-works','How it works'],['/customers','Who Bylda is for'],['/sales-guides','Sales guides'],['/vision','Vision'],['/integrations','Integrations'],['/gong-alternative','Bylda vs Gong'],['/crm-automation','CRM automation'],
 ['/behavioral-sales-intelligence','What is behavioral sales intelligence?'],
 ['/blog/how-to-identify-a-deal-at-risk','How to identify a deal at risk'],['/blog/crm-data-vs-sales-behavior','CRM data vs sales behavior']])
const film=(name,label)=>`<video class="example" controls muted playsinline preload="none" title="${label}" aria-label="${label}" poster="/films/${name}.jpg" src="/films/${name}.mp4"></video>`
const cards=paths=>'<div class="guideLinks">'+paths.map(p=>{if(!names[p])throw Error('No name for '+p);return `<a href="${p}">${names[p]} ↗</a>`}).join('')+'</div>'
const paras=(p)=>p?`<p>${p}</p>`:''
const table=(head,rows)=>`<div class="table scroll" tabindex="0" role="region" aria-label="Table"><table class="c${head.length}"><thead><tr>${head.map(h=>`<th scope="col">${h||'<span class="sr">Aspect</span>'}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
const kinds={
 table:s=>`<div class="head"><h2>${s.h}</h2>${paras(s.p)}</div>${table(s.head,s.rows)}`,
 exchange:s=>`<div class="split"><div><h2>${s.h}</h2>${paras(s.p)}</div><div class="script">${s.rows.map(([a,b])=>`<div><small>${a}</small><p>${b}</p></div>`).join('')}</div></div>`,
 steps:s=>`<h2>${s.h}</h2><ol class="steps3 n${s.items.length}">${s.items.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`,
 prose:s=>`<div class="split top"><h2>${s.h}</h2><div class="copy">${s.ps.map(p=>`<p>${p}</p>`).join('')}</div></div>`,
 list:s=>`<div class="split top"><h2>${s.h}</h2><ul class="checks">${s.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`,
 compare:s=>`<h2>${s.h}</h2><div class="split roles">${[s.left,s.right].map(([t,l])=>`<article><h3>${t}</h3><ul>${l.map(i=>`<li>${i}</li>`).join('')}</ul></article>`).join('')}</div>`,
 metrics:s=>`<div class="split"><div><h2>${s.h}</h2>${paras(s.p)}</div><div class="measure filled"><h3>${s.title}</h3>${s.rows.map(([l,v,n])=>`<div class="metric">${l} <strong>${v}%</strong></div><div class="meter"><b style="width:${v}%"></b></div><small>${n}</small>`).join('')}<p>Sample data for illustration.</p></div></div>`
}
const sections=(list,offset=0)=>list.map((s,i)=>`<section class="${(i+offset)%2?'band':'block'} mod mod-${s.k}"><div class="wrap">${kinds[s.k](s)}</div></section>`).join('')
const faqBlock=list=>`<section class="wrap block faq"><h2>Questions<br>teams ask.</h2><div>${list.map(([q,a])=>`<details name="question"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`
const hero=({trail,h1,lead,film:f,cta=true,note='',label})=>`<div class="band pageHero"><div class="wrap ${f?'split':''}"><div>${crumbs(trail)}<h1>${h1}</h1><p class="deck">${lead}</p>${note?`<p class="status">${note}</p>`:''}${cta?'<div class="buttons"><button class="cta" data-contact="Direct" aria-haspopup="dialog">Request a demo ↗</button><a class="outline" href="/#showreel">Watch walkthrough</a></div>':''}</div>${f?`<div>${film(f,label||'Illustrative product example')}<p class="caption">Silent product example with sample data.</p></div>`:''}</div></div>`
const more=(paths,h='Keep reading')=>`<section class="wrap more"><h2>${h}</h2>${cards(paths)}</section>`

await cp('scripts/launch','dist',{recursive:true})
const written=[]
async function emit(p,opts={}){
 await writeFile('dist'+p.path+'.html',page(p))
 // prerender.mjs also leaves <path>/index.html; keep one file per URL.
 if(existsSync('dist'+p.path+'/index.html'))await rm('dist'+p.path+'/index.html')
 if(!p.noindex)written.push(p.path)
}

// Product, audience and category pages
for(const p of pages){
 const parent=p.path.startsWith('/product/')||p.group==='Product'?[['Product','/product']]:p.path.startsWith('/integrations/')?[['Integrations','/integrations']]:[]
 const trail=[...parent,[p.name,p.path]]
 await emit({path:p.path,title:p.title,desc:p.desc,trail,faq:p.faq,
  body:hero({trail,h1:p.h1,lead:p.lead,film:p.film,note:p.status,label:p.name+' example with sample data'})+sections(p.sections)+(p.faq?faqBlock(p.faq):'')+more(p.related)})
}

// Product overview
{
 const trail=[['Product','/product']]
 const find=x=>pages.find(p=>p.path===x)
 const groups=[
  ['Find what to coach','Start from what repeats across the team.',['/product/behavior-analysis','/product/calls','/product/ask-bylda','/product/prospects']],
  ['Review the evidence','Open the exchange before you give feedback.',['/product/call-review','/product/behavior-profiles','/sales-call-auditing']],
  ['Coach the change','One behavior, with words the rep can use.',['/product/coaching-focus','/product/knowledge','/product/rep-brief','/product/daily-brief']],
  ['Check that it held','Compare later calls where the chance came up.',['/product/behavior-change-results','/product/monitors','/product/weekly-reports']]]
 await emit({path:'/product',title:'Sales Call Analysis and Coaching Platform',desc:'Tour the Bylda platform. Find what to coach, review the exchange, give each rep one behavior to practice and check whether it carried over.',trail,
 body:hero({trail,h1:'From a missed moment to a better habit.',lead:'Bylda reads your team’s recorded sales calls, finds what keeps repeating and gives each rep one thing to practice. Then it checks the next calls.',film:'hero'})+
 `<section class="block mod"><div class="wrap"><h2>Four jobs, in order.</h2><div class="jobs">${groups.map(([h,d,l])=>`<div class="job"><div><h3>${h}</h3><p>${d}</p></div><ul>${l.map(x=>`<li><a href="${x}"><b>${find(x).name}${find(x).status?' <em>Planned</em>':''}</b><span>${find(x).h1}</span></a></li>`).join('')}</ul></div>`).join('')}</div></div></section>`+
 sections([{k:'exchange',h:'The whole loop on one call',p:'A sample exchange, from the buyer’s words to the result four weeks later.',rows:[['Buyer · 14:28','“The bigger issue is switching everyone over.”'],['What Bylda flags','Jordan answered the cost. The switch was left open.'],['What Jordan practices','“What part of switching would be hardest for your team?”'],['Later calls','Explored 6 of 9 concerns, up from 2 of 6.']]},
 {k:'compare',h:'Where Bylda fits',left:['Keep using',['Your CRM as the system of record','Your dialer or meeting recorder','Your sales methodology','Your one-on-ones']],right:['Add Bylda for',['Choosing which calls to hear','Feedback tied to an exact exchange','One coaching goal per rep','Before-and-after checks']]}],1)+more(['/how-it-works','/for-sales-managers','/for-sales-reps','/integrations'],'Explore further')})
}

// How it works
{
 const trail=[['How it works','/how-it-works']]
 await emit({path:'/how-it-works',title:'How Bylda Works: From Sales Call to Coaching',desc:'Follow one buyer objection through Bylda, from the recorded call to the coaching note, the practice reply and the check on later calls.',trail,
 body:hero({trail,h1:'Follow one objection all the way through.',lead:'A buyer says switching is the real problem. The rep talks about price. Here’s what happens next.'})+
 `<section id="showreel" class="wrap"><iframe src="/studio/showreel" id="liveFilm" title="Call coaching walkthrough with six chapters"></iframe><p class="caption">Interactive walkthrough with sample data. It follows a second call, where the buyer objects to the price. Choose a chapter to jump ahead.</p></section>`+
 sections([
 {k:'steps',h:'Seven steps, one behavior',items:[['The buyer raises a concern','“The bigger issue is switching everyone over.”'],['The rep misses it','“We can work with the cost.” The switch goes unanswered.'],['Bylda marks the moment','14:28, with the lines before and after it.'],['The manager listens','Under a minute. They agree it’s worth coaching.'],['The rep gets one focus','Ask about the concern before offering a solution.'],['They rehearse a reply','“What part of switching would be hardest for your team?”'],['Later calls show the change','Six of nine concerns explored, up from two of six.']]},
 {k:'table',h:'What each part means',p:'The walkthrough uses these six words. They’re plain on purpose.',head:['Chapter','Meaning','In the example'],rows:[['Event','Something happened on the call','A pricing concern at 18:42'],['Behavior','What the rep did about it','Answered in 0.4 seconds'],['Pattern','It happens on other calls too','4 of the last 6 price talks'],['Outcome','What tended to follow','Fewer agreed next steps'],['Change','The one thing to practice','Pause, then ask'],['Measure','Whether later calls look different','Talk share after coaching']]},
 {k:'prose',h:'What you need to start',ps:['Recorded calls, from a dialer or meeting recorder or as audio files. A CRM helps you see calls next to deals, but untidy records won’t stop you.','You also need a coaching question. “Why do good first calls go quiet?” is a better start than “analyze everything.”','Results are associations. Bylda shows the sample size and the calls behind each number so you can judge how much weight to give it.']}])+more(['/ai-sales-call-analysis','/ai-sales-coaching','/security'])})
}

// FAQ
{
 const trail=[['FAQ','/faq']],flat=faqs.flatMap(f=>f[1])
 await emit({path:'/faq',title:'Bylda FAQ: Calls, Coaching, Pricing and Privacy',desc:'Answers about how Bylda analyzes sales calls, what reps and managers see, how pricing works and what happens to your recordings.',trail,faq:flat,
 body:hero({trail,h1:'Questions, answered plainly.',lead:'If yours isn’t here, write to <a class="link" href="mailto:hello@usebylda.com">hello@usebylda.com</a>.',cta:false})+faqs.map(([h,l],i)=>`<section class="${i%2?'band':'block'} mod"><div class="wrap faq"><h2>${h}</h2><div>${l.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`).join('')+more(['/security','/integrations','/sales-guides','/customers'],'Related pages')})
}

// Demo request. contact.js opens the form on this page.
{
 const trail=[['Request a demo','/waitlist']]
 await emit({path:'/waitlist',title:'Request a Bylda Demo',desc:'See Bylda on sample calls and talk through your team’s coaching question. Tell us your team size and weekly call volume to get started.',trail,end:'Bring one coaching question.',
 body:hero({trail,h1:'See what you’d coach first.',lead:'Tell us about your team and we’ll arrange a walkthrough around a coaching question you have right now.',film:'hero'})+
 sections([{k:'steps',h:'What happens next',items:[['Two short steps','Your contact details, then team size, weekly calls and industry.'],['We email you','We’ll reply to arrange a time and ask which recorder and CRM you use.'],['The walkthrough','We look at sample calls together and talk through how it would work with yours.']]},
 {k:'compare',h:'Is it a fit?',left:['Probably not yet',['Calls aren’t recorded, or can’t be','Most selling happens by email or chat','Fewer than about five reps','You need a call recorder or CRM']],right:['Good time to talk',['B2B calls with discovery and objections','Calls are already being recorded','Managers have more reps than listening time','There’s a performance gap you can’t explain']]},
 {k:'table',h:'What the walkthrough covers',head:['Topic','You’ll see','You can ask'],rows:[['Finding a pattern','A sample team and the behavior that repeats','How is an opportunity counted?'],['Reviewing the call','The exchange behind one finding','What if my rep disagrees?'],['Coaching the change','One goal, with words to practice','Can we use our own methodology?'],['Checking later calls','A before-and-after comparison','How many calls do we need?'],['Your setup','What we’d need from your recorder and CRM','Who can see our recordings?']]},
 {k:'list',h:'Useful to bring',items:['A question like “why do our pricing calls stall?”','The recorder or dialer you use','Your rough weekly call volume','Whoever runs the one-on-ones']}])+more(['/product','/customers','/security'],'Before we talk')})
}

// Contact
{
 const trail=[['Contact','/contact']]
 const mail=(a)=>`<a class="link" href="mailto:${a}@usebylda.com">${a}@usebylda.com</a>`
 await emit({path:'/contact',title:'Contact Bylda: Sales, Support and Security',desc:'Request a demo or reach the Bylda team by email for sales, support, security reviews, press and careers.',trail,type:'ContactPage',
 body:hero({trail,h1:'Talk to a person.',lead:'For a walkthrough, request a demo. For everything else, choose the inbox that fits and tell us what you need.'})+
 `<section class="block mod"><div class="wrap"><h2>Straight to the right inbox.</h2>${table(['For','Write to','Helpful to include'],[['Sales',mail('sales'),'Team size and the recorder you use'],['Support',mail('support'),'The call or page, and what you expected'],['Security',mail('security'),'Your questionnaire or DPA request'],['Privacy',mail('privacy'),'Your request and the account it concerns'],['Press',mail('press'),'Your deadline'],['Careers',mail('careers'),'The role, and work you’re proud of'],['Anything else',mail('hello'),'Whatever helps us answer']])}</div></section>`+
 sections([{k:'steps',h:'What happens after you write',items:[['It reaches the team','There’s no ticket maze. Someone on the team reads your message.'],['We reply by email','If we need more detail, we’ll ask before we guess.'],['For demos, we set a time','You’ll get a walkthrough built around your coaching question.']]},
 {k:'list',h:'Before you send it',items:['Leave out call recordings and customer details','Name the page or call if something looks wrong','For security reviews, include your deadline','For a demo, tell us which recorder you use']},
 {k:'prose',h:'You might find it faster here',ps:['<a class="link" href="/faq">The FAQ</a> covers pricing, setup, what reps see and what happens to recordings.','<a class="link" href="/security">The security page</a> sets out how conversation data is handled.','<a class="link" href="/integrations">Integrations</a> explains how Bylda works beside your CRM and recorder.']}],1)})
}

// Guides
const gpaths=guides.map(g=>'/'+g[0])
{
 const trail=[['Sales guides','/sales-guides']]
 const groups=[['Run better calls',['cold-call-opening','discovery-calls','objection-handling']],['Review what happened',['sales-call-scorecard','talk-to-listen-ratio']],['Coach the team',['sales-one-on-one','sales-coaching-plan']]]
 await emit({path:'/sales-guides',title:'Sales Coaching Guides and Templates',desc:'Free scorecards, question lists, objection replies, coaching plans and agendas for sales managers and reps. No form to fill in.',type:'CollectionPage',trail,
 body:hero({trail,h1:'Sales coaching guides',lead:'Templates, questions and worked examples you can use on today’s calls. Nothing to download and no form to fill in.',cta:false})+
 `<section class="block mod"><div class="wrap jobs">${groups.map(([h,l])=>`<div class="job"><div><h2>${h}</h2></div><ul>${l.map(s=>{const g=guides.find(x=>x[0]===s);return `<li><a href="/${s}"><b>${g[1]}</b><span>${g[2]}</span></a></li>`}).join('')}</ul></div>`).join('')}</div></section>`+
 sections([{k:'prose',h:'Not sure where to start?',ps:['If deals stall after pricing, open <a class="link" href="/objection-handling">objection handling</a>. If first calls go nowhere, try the <a class="link" href="/discovery-calls">discovery questions</a>.','Managers can begin with the <a class="link" href="/sales-call-scorecard">scorecard</a>, use it on five calls, then build a <a class="link" href="/sales-coaching-plan">four-week plan</a> around the most common miss.']}],1)})
}
for(const [slug,title,desc,f,quote,tip,steps,related] of guides){
 const path='/'+slug,trail=[['Sales guides','/sales-guides'],[title,path]]
 await emit({path,title,desc,type:'Article',trail,
 body:hero({trail,h1:title,lead:desc,film:f,cta:false,label:title+' example'})+
 sections(extras[slug].slice(0,1))+
 `<section class="band mod"><div class="wrap split guideBody"><div><small>Practice example</small><h2>${quote}</h2><p>${tip}</p></div><div>${steps.map(([h,p])=>'<section><h3>'+h+'</h3><p>'+p+'</p></section>').join('')}</div></div></section>`+
 sections(extras[slug].slice(1))+
 more([...gpaths.filter(p=>p!==path).slice(0,3),'/'+related],'More for your next call')})
}

// Existing editorial pages: keep the words, move them into the shell.
const done=new Set(written)
const files=[]
for(const dir of ['','blog/','integrations/'])for(const f of await readdir('dist/'+dir))if(f.endsWith('.html')&&!['index.html','404.html'].includes(f))files.push('/'+dir+f.slice(0,-5))
// llms copy and article text used the previous names for these pages
const retired={'/product/coach-queue':'/product/daily-brief','/product/team-trends':'/product/behavior-analysis','/product/outcome-graph':'/behavior-graph','/product/buyer-models':'/product/prospects','/product/simulations':'/product/coaching-focus'}
const meta={
 '/integrations':{desc:'Bylda works beside your CRM, dialer and meeting recorder. See what it reads today, what’s planned and how to bring in calls.'},
 '/security':{desc:'How Bylda handles sales conversations: no training on your data, encryption, rep-first visibility and deletion you can ask for.'},
 '/sitemap':null
}
for(const path of files){
 if(done.has(path)||path==='/sitemap')continue
 const src=await readFile('dist'+path+'.html','utf8')
 const m=src.match(/<article id="article" class="story">([\s\S]*)<\/article>/)
 if(!m){console.log('[pages] no article in',path);continue}
 const get=re=>(src.match(re)||[])[1]
 const dec=s=>s.replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&amp;','&')
 const title=dec(get(/<title>([^<]*)/)).replace(/ — Bylda$/,' | Bylda')
 const post=path.startsWith('/blog/')
 let body=m[1].replace(/href="(\/[^"#?]*?)\/?((?:#[^"]*)?)"/g,(_,p,h)=>`href="${retired[p]||p||'/'}${h}"`)
 body=body.replace(/href="\/waitlist"/g,'href="/waitlist"')
 if(path==='/privacy'){
  const before=body
  body=body.replace(/(<li><strong>Website data<\/strong>)/,'<li><strong>Demo request data</strong> — the name, work email, company, team size, weekly call volume and industry you enter when you request a demo. We use it to reply and prepare the walkthrough, and we keep it in Google Sheets. Cloudflare Turnstile checks that the request comes from a person.</li>$1').replace(/LAST UPDATED · [^<]*/,'LAST UPDATED · 23 DECEMBER 2026')
  if(before===body)throw Error('Privacy notice changed; update the demo request disclosure')
 }
 const label=path==='/blog'?'Blog':names[path]||dec(title).split(/ [—|:] | \| /)[0].replace(/\?.*$/,'?')
 const trail=[...(post?[['Blog','/blog']]:[]),[label,path]]
 await emit({path,title,desc:meta[path]?.desc||dec(get(/<meta name="description" content="([^"]*)/)),trail,type:post?'BlogPosting':'WebPage',
  end:['/privacy','/terms'].includes(path)?false:undefined,
  body:`<article class="story ${post?'post-page':''}">${body.replace(/(<div class="wrap page-hero-inner">)/,'$1'+crumbs(trail))}</article>`+(additions[path]?sections(additions[path],1):'')})
}

// Human sitemap, 404 and machine-readable files come from what was written.
{
 const trail=[['Sitemap','/sitemap']]
 const titleOf=async p=>(await readFile('dist'+p+'.html','utf8')).match(/<title>([^<]*)/)[1].replace(/ \| Bylda$/,'')
 const set=(h,l)=>[h,l]
 const col=[set('Product',written.filter(p=>p==='/product'||p==='/how-it-works'||p.startsWith('/product/')||pages.some(x=>x.path===p&&x.group==='Product'))),set('Teams and integrations',written.filter(p=>/^\/(for-|integrations|customers)/.test(p))),set('Guides',['/sales-guides',...gpaths]),set('Blog',written.filter(p=>p.startsWith('/blog'))),]
 const used=new Set(col.flatMap(c=>c[1]));col.push(set('Compare and company',[...written.filter(p=>!used.has(p)),'/sitemap']))
 let html=''
 for(const [h,l] of col)html+=`<div class="job"><div><h2>${h}</h2></div><ul class="plain">${(await Promise.all([...new Set(l)].map(async p=>`<li><a href="${p}">${names[p]||(p==='/sitemap'?'Sitemap':await titleOf(p))}</a></li>`))).join('')}</ul></div>`
 await emit({path:'/sitemap',title:'Sitemap: All Pages on usebylda.com',desc:'Every page on the Bylda website, grouped by product, team, guide, blog and company.',trail,end:false,
 body:hero({trail,h1:'Everything on this site',lead:'Looking for something specific? It’s here.',cta:false})+`<section class="block mod"><div class="wrap jobs">${html}</div></section>`})
}
await writeFile('dist/404.html',page({path:'/404',title:'Page not found',desc:'This page has moved or never existed.',noindex:true,end:false,
 body:hero({trail:[['Page not found','/404']],h1:'That page isn’t here.',lead:'It may have moved, or the link has a typo. These are the pages people usually want.',cta:false})+`<section class="wrap block">${cards(['/ai-sales-call-analysis','/ai-sales-coaching','/for-sales-managers','/objection-handling','/integrations','/security'])}<p class="deck"><a class="link" href="/sitemap">See every page →</a></p></section>`}))
const urls=['/',...written]
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(p=>`<url><loc>${origin}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`)
for(const f of ['robots.txt','llms.txt','llms-full.txt','feed.xml']){
 let t=(await readFile(f,'utf8')).replaceAll('https://usebylda.com',origin)
 for(const [a,b] of Object.entries(retired))t=t.replaceAll(origin+a,origin+b)
 await writeFile('dist/'+f,t)
}
for(const p of Object.keys(retired)){await rm('dist'+p+'.html',{force:true});await rm('dist'+p,{recursive:true,force:true})}
console.log('[pages]',urls.length,'pages in one shell')
