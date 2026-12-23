// One shell for every page: the homepage header, footer and demo dialog.
import {readFile} from 'node:fs/promises'
export const origin='https://www.usebylda.com'
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const home=await readFile(new URL('../launch/index.html',import.meta.url),'utf8')
const part=(a,b)=>{
 const i=home.indexOf(a),j=home.indexOf(b,i)
 if(i<0||j<0)throw Error('Homepage marker missing: '+a)
 return home.slice(i,j+b.length)
}
const absolute=s=>s.replaceAll('href="#top"','href="/"').replaceAll('href="#','href="/#').replaceAll('src="assets/','src="/assets/')
const header=absolute(part('<header>','</header>'))
const footer=absolute(part('<footer>','</footer>'))
const dialog=absolute(part('<dialog id="contact"','</dialog>'))
export const closing=(title='See Bylda with your team.')=>`<section class="wrap end"><h2>${title}</h2><button class="outline" data-contact="Footer" aria-haspopup="dialog">Request a demo ↗</button></section>`
const org={'@type':'Organization',name:'Bylda',url:origin+'/',logo:origin+'/icon-512.png'}

/** trail: [[label, path]...] ending with the current page. */
export function page({path,title,desc,body,type='WebPage',trail=[],faq,noindex=false,end}){
 const url=origin+path
 const full=/bylda/i.test(title)||title.length>52?title:title+' | Bylda'
 const graph=[{'@type':type,...(type==='Article'||type==='BlogPosting'?{headline:title,author:org,publisher:org,mainEntityOfPage:url,image:origin+'/assets/bylda-coaching.png'}:{name:title}),description:desc,url}]
 if(trail.length)graph.push({'@type':'BreadcrumbList',itemListElement:[['Home','/'],...trail].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:origin+p}))})
 if(faq)graph.push({'@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
${noindex?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">`}
<meta property="og:type" content="${/Article|Posting/.test(type)?'article':'website'}"><meta property="og:site_name" content="Bylda">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${origin}/assets/bylda-coaching.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#9b0e1c">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>
<link rel="icon" href="/assets/mark.svg"><link rel="preload" href="/assets/satoshi.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/responsive.css"><link rel="stylesheet" href="/contact.css"><link rel="stylesheet" href="/pages.css">
<script defer src="/guide.js"></script><script defer src="/contact.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a>
${header}
<main id="main">${body}${end===false?'':closing(end)}</main>
${footer}${dialog}
</body></html>`
}
export const crumbs=trail=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${trail.map(([l,p],i)=>i===trail.length-1?`<span aria-current="page">${l}</span>`:`<a href="${p}">${l}</a>`).join('')}</nav>`
