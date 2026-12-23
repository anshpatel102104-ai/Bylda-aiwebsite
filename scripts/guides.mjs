import {readFile, writeFile, cp} from 'node:fs/promises'
const origin='https://www.usebylda.com'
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
await cp('scripts/launch','dist',{recursive:true})
const home=await readFile('dist/index.html','utf8')
const header=home.slice(home.indexOf('<header>'),home.indexOf('</header>')+9).replaceAll('href="#','href="/#')
const footer=home.slice(home.indexOf('<footer>'),home.indexOf('<aside')).replaceAll('href="#','href="/#')
const links=skip=>'<div class="guideLinks">'+guides.filter(g=>g[0]!==skip).map(([path,title])=>'<a href="/'+path+'">'+title+' ↗</a>').join('')+'</div>'
const hub=['sales-guides','Sales coaching guides','Practical templates, questions and worked examples for sales managers and reps. Choose a call to review or a skill to practice.']
for(const [path,title,desc,film,quote,tip,steps,related] of [hub,...guides]){
 const url=origin+'/'+path
 const html=home.slice(0,home.indexOf('<title>'))+`<title>${title} | Bylda</title>
<meta name="description" content="${desc}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${title} | Bylda"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="${film?'article':'website'}"><meta property="og:image" content="${origin}/assets/bylda-coaching.png"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':film?'Article':'CollectionPage',name:title,headline:title,description:desc,url,author:{'@type':'Organization',name:'Bylda'}})}</script>
<link rel="icon" href="/assets/mark.svg"><link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/responsive.css"><link rel="stylesheet" href="/contact.css"><script defer src="/guide.js"></script><script defer src="/contact.js"></script></head><body>${header}
<main id="main"><div class="band"><div class="wrap ${film?'split':''}"><div><a href="/sales-guides" class="tag">Sales guides</a><h1>${title}</h1><p class="deck">${desc}</p></div>
${film?`<video class="example" controls muted playsinline preload="none" title="Illustrative coaching example" poster="/films/${film}.jpg" src="/films/${film}.mp4"></video>`:links()}</div></div>
${film?`<article class="wrap block split guideBody"><div><small>Practice example</small><h2>${quote}</h2><p>${tip}</p><a class="link" href="/${related}">Explore Bylda for this workflow →</a></div><div>${steps.map(([h,p])=>'<section><h3>'+h+'</h3><p>'+p+'</p></section>').join('')}</div></article>`:''}
<section class="wrap end"><h2>See Bylda with your team.</h2><button class="outline" data-contact="Footer">Request a demo ↗</button></section>
${film?'<section class="wrap more"><h2>More sales guides</h2>'+links(path)+'</section>':''}</main>${footer}${home.slice(home.indexOf('<dialog id="contact"'))}`
 await writeFile('dist/'+path+'.html',html)
}
const productRoutes=['rep-brief','prospects','ask-bylda','knowledge','monitors','calls'].map(name=>['product/'+name])
const map=await readFile('sitemap.xml','utf8')
await writeFile('dist/sitemap.xml',map.replaceAll('https://usebylda.com',origin).replace('<lastmod>2026-10-07</lastmod>', '<lastmod>2026-12-23</lastmod>').replace('</urlset>',[hub,...guides,...productRoutes].filter(([path])=>!map.includes('.com/'+path+'</loc>')).map(([path])=>'<url><loc>'+origin+'/'+path+'</loc></url>').join('\n')+'\n</urlset>'))
await writeFile('dist/robots.txt',(await readFile('robots.txt','utf8')).replaceAll('https://usebylda.com',origin))
