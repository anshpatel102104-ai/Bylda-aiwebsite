const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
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
})
