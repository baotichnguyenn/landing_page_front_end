import {readFileSync,writeFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

// Trusted, local catalogue only. Both print editions use the interactive book's entries.
const catalogue=['school.js','content.js','english.js','scene.js','components.js'].map(file=>readFileSync(file,'utf8')).join('\n')
for(const lang of ['vi','en']){
 const {chapters,shore}=runInNewContext(catalogue+`
  ;({chapters:printOrder.map(id=>bookEntry(id)),shore:footer(false,'index.html')})`,{english:lang==='en'})
 const title=lang==='en'?'Curriculum':'Chương trình học'
 const body=chapters.map(([heading,lead,items])=>`<section><h2>${heading}</h2><p>${lead}</p>
 ${items.map(([name,text])=>(name?'<h3>'+name+'</h3>':'')+'<p>'+text+'</p>').join('\n')}</section>`).join('\n')
 writeFileSync('syllabus-'+lang+'.html',`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Columbus School</title>
 <link rel="stylesheet" href="style.css"><link rel="stylesheet" href="form-motion.css"><link rel="stylesheet" href="reveals.css">
 <script defer src="footer-controls.js"></script><script defer src="reveals.js"></script>
 <style>
 body{--head:0px}
 main{padding:48px 0 var(--sky-depth)}
 main>div{width:min(88%,760px);margin:auto}
 section{margin:60px auto}h2,h3{break-after:avoid}h1{margin-top:36px}@media print{footer{display:none}main{background:none;padding-bottom:0}section{break-before:page}section:first-of-type{break-before:auto}}</style></head>
 <body><main><div><a href="index.html#syllabus">← Columbus School</a><h1>${title}</h1>${body}</div></main><footer>${shore}</footer></body></html>`)
}
