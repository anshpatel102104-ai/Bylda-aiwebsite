const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const small=matchMedia('(max-width:740px)')
const contact=$('#contact'),modal=$('#cinema'),movie=$('#cinema video'),clip=$('.clip video')
const features=[
 ['Team','Team overview','See where to listen first.','Compare reps on the same behavior.|Check how often the opportunity came up.|Start with the change that stands out.','team','detail','Spot a change in how the team handles objections.'],
 ['Calls','Call analysis','Go straight to the exchange.','Open Jordan’s discovery call.|Jump to the concern at 14:28.|Follow the transcript as the buyer speaks.','playback','exchange','Find the concern behind a price objection.'],
 ['Evidence','Supporting evidence','Check the finding against the words.','Read the buyer’s concern in context.|See how Jordan responded.|Consider what remained unresolved.','finding','hands','Check what the rep answered and what stayed open.'],
 ['Coaching','Coaching objective','Give the rep one move to practice.','Ask what would make switching difficult.|Confirm the concern before offering an answer.|Review the example together.','practice','listening','Turn the exchange into a specific question to try.'],
 ['Trends','Behavioral change','See if the behavior carries over.','Compare similar opportunities over time.|Keep small samples in perspective.|Check buyer responses separately.','change','portrait','Compare later calls with earlier ones.']
]
const reel=$('#liveFilm')
const days=[
 ['Mon','Review the team','Clarification is down. Look at how many calls included a concern the rep could have explored.','manager','mobile'],
 ['Tue','Review Jordan’s call','The buyer raises two issues. Jordan answers the first one, then asks about the rollout.','call','phonecall'],
 ['Wed','Check the wording','Is the buyer asking for a lower price, or worried about moving everyone over? Read the next line.','transcript','phonerep'],
 ['Thu','Agree on a question','Practice asking what part of switching feels risky. Give the buyer time to answer.','rep','phonecoach'],
 ['Fri','Set a follow-up','Choose a later review window. Compare only calls where a buyer raised a concern.','trend','phonecoach']
]
const moments=[
 ['14:28','Buyer','The cost is one thing. The bigger issue is switching everyone over.','The buyer names two concerns and tells us which one matters more.','Ask “What part of switching would be hardest for your team?”'],
 ['14:41','Jordan','We can work with the cost. What does your rollout currently look like?','Jordan offers price flexibility before clarifying the risk.','Try reflecting the priority first. “It sounds like the transition is the bigger worry. What would a smooth switch look like?”'],
 ['14:57','Buyer','We’d need our operations lead involved before moving ahead.','The buyer identifies someone who needs to be involved.','Confirm a next step. “Would it help to include your operations lead in a rollout discussion?”']
]
const questions=[
 ['What does Bylda look for?','Bylda follows observable actions such as asking about a concern, listening to the answer and confirming a next step. Each finding can be checked against the exchange.'],
 ['Do I need to listen to every call?','Start with the team overview, then open the calls behind a pattern. The timeline takes you to the relevant exchange so you can review it in context.'],
 ['How is this different from a call summary?','A summary tells you what came up. Bylda also shows how a rep responded and whether a similar response appears across other calls.'],
 ['What counts as an opportunity?','It depends on the behavior. For objection clarification, the buyer first needs to express a concern. Calls without a concern don’t count against the rep.'],
 ['Can a rep see their own feedback?','The rep view includes personal examples, a practice objective and a way to review progress. The manager view covers the team.'],
 ['Does a pattern explain why a deal closed?','A pattern shows what happened together. Buyer priorities, deal context and sample size all matter when interpreting the result.'],
 ['Is this live customer data?','These examples use fictional conversations. The walkthrough is silent and all interactions here are simulated.']
]
function select(list,i){list.forEach((el,k)=>{el.classList.toggle('active',k===i);el.setAttribute('aria-pressed',String(k===i))})}
function pauseLabel(button,paused,what){
 button.classList.toggle('paused',paused);button.ariaLabel=(paused?'Play ':'Pause ')+what
}
function openFilm(name){
 movie.poster='films/'+name+'.jpg';movie.src='films/'+name+'.mp4'
 modal.showModal();overlay(true);clip.pause();movie.play().catch(()=>{})
}
function closeMenus(){
 $('#nav').classList.remove('open');$('#burger').ariaExpanded='false'
 $$('.drop button').forEach(b=>b.ariaExpanded='false')
}
$('#burger').onclick=e=>{
 const open=$('#nav').classList.toggle('open')
 e.currentTarget.ariaExpanded=String(open)
}
$$('.drop button').forEach(btn=>btn.onclick=()=>{
 const open=btn.ariaExpanded!=='true'
 $$('.drop button').forEach(b=>b.ariaExpanded='false')
 btn.ariaExpanded=String(open)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()})
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button')
 if(!e.target.closest('header')||a?.matches('a'))closeMenus()
 if(a?.dataset.film)openFilm(a.dataset.film)
 if(a?.dataset.tab)activate(+a.dataset.tab)
})
$('#cinema button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{movie.pause();movie.removeAttribute('src');movie.load();syncClip()}
const examples=[
 ['Buyer   ·   14:28','“The bigger issue is switching everyone over.”'],
 ['Jordan   ·   14:41','“We can work with the cost.”'],
 ['Coaching note','Ask about the switch before talking about price.'],
 ['Practice reply','“What part of switching would be hardest for your team?”']
]
let slide=0,heroStill=motion.matches,autoAt=0,elapsed=0,last=0
const sculpture=$('#sculpture')
function changeSlide(i){
 slide=(i+examples.length)%examples.length
 $('.signalLabel').textContent=examples[slide][0]
 const q=$('.quote')
 q.textContent=examples[slide][1]
 q.classList.remove('enter');void q.offsetWidth;q.classList.add('enter')
 $('#count').textContent=(slide+1)+' / '+examples.length
 autoAt=Date.now()+4200
 signal(sculpture,slide,elapsed)
}
function pauseHero(){pauseLabel($('#heroToggle'),heroStill,'example')}
$('#prev').onclick=()=>changeSlide(slide-1)
$('#next').onclick=()=>changeSlide(slide+1)
$('#heroToggle').onclick=()=>{heroStill=!heroStill;autoAt=Date.now()+4200;pauseHero()}
changeSlide(0);pauseHero()
function pulse(now){
 if(!heroStill&&!contact.open&&!modal.open&&scrollY<innerHeight&&now-last>=40){
  elapsed+=Math.min(.08,(now-last)/1000);last=now
  if(Date.now()>autoAt)changeSlide(slide+1)
  signal(sculpture,slide,elapsed)
 }
 requestAnimationFrame(pulse)
}
requestAnimationFrame(pulse)
function overlay(active){
 reel.contentWindow?.dispatchEvent(new CustomEvent('overlay',{detail:active}))
}
modal.addEventListener('close',()=>overlay(false))
const practice=[
 ['Rollout','“The bigger issue is switching everyone over.”','“We can work with the cost.”','“What part of switching would be hardest for your team?”'],
 ['Price','“That’s more than we budgeted.”','“We can offer a discount this month.”','“Is it the upfront cost or the monthly bill that concerns you?”'],
 ['Approval','“Our operations lead needs to weigh in.”','“I’ll send a proposal over.”','“What would your operations lead need to see before signing off?”']
]
$('.objections').innerHTML=practice.map(row=>'<button>'+row[0]+'</button>').join('')
function practiceView(i){
 select($$('.objections button'),i)
 $('.script').innerHTML=['Buyer','Original reply','Try asking'].map((name,j)=>`<div class="enter"><small>${name}</small><p>${practice[i][j+1]}</p></div>`).join('')
}
$$('.objections button').forEach((b,i)=>b.onclick=()=>practiceView(i))
practiceView(0)
const measureObserver=new IntersectionObserver(([e])=>{
 if(e.isIntersecting){$('.measure').classList.add('filled');measureObserver.disconnect()}
},{threshold:.25})
measureObserver.observe($('.measure'))
$('.tabs').innerHTML=features.map((f,i)=>`<button data-tab="${i}"><b>0${i+1}</b>${f[0]}</button>`).join('')
let clipVisible=false,clipPaused=motion.matches,tab=0
function syncClip(){
 pauseLabel($('.clip .pause'),clipPaused,'example')
 if(!clipVisible||clipPaused||contact.open||modal.open)clip.pause()
 else clip.play().catch(()=>{})
}
function activate(i){
 const f=features[i];tab=i
 const list=$$('.tabs button')
 select(list,i)
 $('.tabs').scrollLeft=list[i].offsetLeft-list[0].offsetLeft-15
 $('#copy').innerHTML=`<h3 class="enter">${f[2]}</h3><ul>${f[3].split('|').map(s=>'<li>'+s+'</li>').join('')}</ul><button class="link" data-film="${f[4]}">Watch example →</button>`
 clip.poster='films/'+f[4]+'.jpg';clip.src='films/'+f[4]+'.mp4'
 $('.clip .expand').dataset.film=f[4]
 syncClip()
}
$('.clip .pause').onclick=()=>{clipPaused=!clipPaused;syncClip()}
activate(0)
new IntersectionObserver(([e])=>{clipVisible=e.isIntersecting;syncClip()}).observe(clip)
$('.dayNav').innerHTML=days.map(d=>'<button>'+d[0]+'</button>').join('')
const dayBtns=$$('.dayNav button')
const cues=['Clarification fell 12 percentage points.','“The bigger issue is switching everyone over.”','Jordan addressed price before exploring the risk.','Ask one clarifying question.','Compare the next five eligible calls.']
function showDay(i){
 select(dayBtns,i)
 const [day,title,body,,screen]=days[i]
 $('#days').innerHTML=`<h3 class="enter">${title}</h3><p>${body}</p>`
 $('.mini').src='product/'+screen+'.png'
 $('.mini').alt=title+' in the Bylda mobile prototype'
 $('.weekDetail').innerHTML='<small>'+day+' / Sample review</small><strong>'+cues[i]+'</strong>'
 for(const el of $$('.weekArt>*')){el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter')}
}
dayBtns.forEach((b,i)=>b.onclick=()=>showDay(i))
showDay(0)
const queue=[['Morgan Shah','4','Clarify before answering price','In four observed opportunities, Morgan answered before asking about the concern. Review the calls together before choosing a goal.'],['Devin Turner','2','Hold the pause after a concern','Devin replied early in both exchanges. Two calls offer limited evidence. Listen for where the buyer may have more to say.'],['Jordan Richards','4','Confirm a follow-up time','One of four discovery calls ended without a follow-up time. Check whether a next step made sense in that call.']]
$('.queue').innerHTML=queue.map(q=>`<button>${q[0]}<small>${q[1]} calls</small></button>`).join('')+'<h3></h3><p></p><small>Illustrative coaching priorities</small>'
$$('.queue button').forEach((b,i)=>b.onclick=()=>{$$('.queue button').forEach(btn=>btn.classList.toggle('selected',btn===b));$('.queue h3').textContent=queue[i][2];$('.queue p').textContent=queue[i][3]})
$('.queue button').click()
$('#moments').innerHTML=moments.map(m=>`<button>${m[0]} · ${m[1]}</button>`).join('')
let timer,position=0,focusIndex=-1
function updateCall(){
 const i=position<13?0:position<29?1:2,m=moments[i]
 $('.player .wave').style.setProperty('--point',Math.min(99,position*100/35)+'%')
 if(i===focusIndex)return
 focusIndex=i;select($$('#moments button'),i)
 $('blockquote').textContent='“'+m[2]+'”';$('.player p').textContent=m[3]
 $('#note').textContent=m[4];$('#note').hidden=true;$('#reveal').textContent='Show coaching note →'
}
function stopCall(){$('#playCall').classList.remove('playing');clearInterval(timer);timer=null;$('#playCall').textContent='Play transcript'}
$$('#moments button').forEach((b,i)=>b.onclick=()=>{stopCall();position=[0,13,29][i];updateCall()})
$('#playCall').onclick=()=>{
 if(timer)return stopCall()
 if(position>=35)position=0
 $('#playCall').classList.add('playing');$('#playCall').textContent='Pause transcript'
 timer=setInterval(()=>{position+=.85;updateCall();if(position>=35)stopCall()},250)
}
$('#reveal').onclick=()=>{stopCall();$('#note').hidden=!$('#note').hidden;$('#reveal').textContent=$('#note').hidden?'Show coaching note →':'Hide coaching note ↑'}
updateCall()
$('#questions').innerHTML=questions.map(([q,a])=>`<details name="question"><summary>${q}</summary><p>${a}</p></details>`).join('')
let dismissed=false
$('aside button:last-child').onclick=()=>{dismissed=true;$('aside').hidden=true}
function onScroll(){
 const vh=innerHeight
 const progress=scrollY/(document.documentElement.scrollHeight-vh)
 $('#read').style.width=100*progress+'%'
 $('aside').hidden=dismissed||progress<.55||progress>.915||contact.open||modal.open
 }
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);onScroll()
const appear=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');appear.unobserve(e.target)}}),{rootMargin:'0px 0px 30px 0px'})
$$('.block>h2,.center,.tour,.roles,.end').forEach(el=>{el.classList.add('reveal');appear.observe(el)})
motion.onchange=()=>{heroStill=clipPaused=motion.matches;pauseHero();syncClip();onScroll()}