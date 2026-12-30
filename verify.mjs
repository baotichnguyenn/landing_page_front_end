import fs from 'node:fs'
import {spawn} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'
fs.mkdirSync('.taste-skill',{recursive:true});fs.mkdirSync('evidence',{recursive:true});
const profile=fs.mkdtempSync(resolve('.taste-skill/check-'))
const browser=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--no-first-run','--disable-background-networking','--user-data-dir='+profile,'--remote-debugging-port=0','about:blank'],{windowsHide:true,stdio:'ignore'})
try{
for(let i=0;i<100&&!fs.existsSync(profile+'/DevToolsActivePort');i++)await wait(150)
const port=parseInt(fs.readFileSync(profile+'/DevToolsActivePort','utf8'))
const targets=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json()
const ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl)
await new Promise(r=>ws.onopen=r)
let id=0,pending={}
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)pending[m.id](m.result)}
const send=(method,params={})=>new Promise(r=>{pending[++id]=r;ws.send(JSON.stringify({id,method,params}))})
async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description);return r.result.value}
await send('Page.navigate',{url:pathToFileURL(resolve('dist/index.html')).href})
await wait(850)
const failures=[]
// Exercise even lazy, small-screen-only and alternate-campus art in the browser.
const images=fs.readdirSync('dist/assets').filter(f=>/\.(svg|png|jpe?g|webp)$/i.test(f)).map(f=>'assets/'+f)
const media=await send('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
 const sources=new Set([...${JSON.stringify(images)},...[albumPhotos,...gallerySets.kitchen,...gallerySets.campus.flatMap(c=>Object.values(c))].flat().map(([file])=>file.startsWith('data:')?file:'assets/'+file)])
 const bad=[]
 await Promise.all(Array.from(sources,async src=>{
  const img=new Image()
  img.src=src
  try{await img.decode()}catch{bad.push(src.slice(0,100))}
 }))
 return {count:sources.size,bad}
})()`})
if(media.exceptionDetails)throw Error(media.exceptionDetails.exception.description)
console.log('Decoded images',media.result.value.count,'failed',media.result.value.bad)
if(media.result.value.bad.length)failures.push(media.result.value.bad)
async function waitFor(condition){
 const deadline=Date.now()+5000
 while(Date.now()<deadline){
  if(await js(condition))return
  await wait(80)
 }
}
async function go(hash){
 await js("location.hash='"+hash+"'")
 await wait(80)
}
async function shot(name,width,scale){
 await wait(760)
 const clip={x:0,y:await js('scrollY'),width,height:width<700?842:940,scale}
 const file=await send('Page.captureScreenshot',{format:'jpeg',quality:89,clip})
 fs.writeFileSync('evidence/'+name+'.jpg',Buffer.from(file.data,'base64'))
}
for(let width of [1440,375,390,768,1024,1920]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:width<700?842:940,deviceScaleFactor:1,mobile:false})
 for(const lang of ['vi','en']){
  if(await js('document.documentElement.lang')!==lang)await js("document.querySelector('#language').click()")
  for(const route of ['home','co-so','tuyen-sinh','ho-tro']){
    await go(route)
    const issues=await js(`(()=>{
     const errors=[]
     if($('#theme')||!$('main>section:first-child.night')||!$('main>section:last-child.night')||!$('footer.night'))errors.push('fixed colours')
     if(all('#syllabus,#clubs,#journey,#meals,#kitchen,#safety,#fees,#offers,#request').some(el=>el.classList.contains('night')))errors.push('reading colours')
     if(all('main h1').length!==1)errors.push('page heading')
     const first={'co-so':'campuses','tuyen-sinh':'registration','ho-tro':'calendar'}[location.hash.slice(1)]
     if(first&&!document.querySelector('main > #'+first+':first-child h1'))errors.push('page opening')
     if(document.documentElement.scrollWidth>innerWidth)errors.push('overflow')
     if(/undefined|\\[object Object\\]/.test(document.body.innerText))errors.push('bad text')
     if([...document.images].some(x=>x.complete&&!x.naturalWidth))errors.push('image')
     if(!document.querySelector($('#visit')?'#visit .lighthouse':'footer .lighthouse')||!getComputedStyle(document.querySelector('main')).backgroundImage.includes('gradient'))errors.push('missing footer scene')
     if($('#contact,#jobs,a[href="#contact"],a[href="#jobs"]'))errors.push('retired support section')
     if(location.hash==='#ho-tro'&&all('main>section').map(el=>el.id).join()!=='calendar,request,parents')errors.push('support order')
     if(location.hash==='#co-so'){
      if(all('.schoolGallery').length!==2)errors.push('missing gallery')
      for(const gallery of all('.schoolGallery')){
       const tiles=[...gallery.querySelectorAll('.galleryTile')].filter(tile=>tile.offsetWidth)
       if(tiles.length!==(gallery.offsetWidth<410?4:gallery.offsetWidth<525?5:6)||tiles.some(t=>!t.offsetHeight||!t.querySelector('img').alt))errors.push('gallery grid')
      }
      if(innerWidth<=980&&$('#campuses .choices').getBoundingClientRect().top>$('#campusGallery').getBoundingClientRect().top)errors.push('campus selector order')
      const grid=$('#campusGallery').getBoundingClientRect(),controls=$('#campuses .explore').getBoundingClientRect()
      if(innerWidth>980&&(grid.right>controls.left||Math.abs(grid.top-controls.top)>1||Math.abs(grid.height-$('#campuses .split').offsetHeight)>1))errors.push('campus split '+[grid.right,controls.left,grid.top,controls.top,grid.height,$('#campuses .split').offsetHeight])
      const entries=bookEntry(2)[2],clubs=all('.clubTile')
      if(clubs.length!==entries.length||!entries.every(([title,body],i)=>clubs.some(tile=>
       tile.querySelector('span').textContent===title&&tile.querySelector('p').textContent===body&&tile.querySelector('img').src.endsWith(clubImages[i]))))errors.push('club artwork and copy')
      if(clubs.some(c=>c.scrollWidth>c.clientWidth+1))errors.push('club overflow')
     }
     if($('#visit')){
      const art=$('#visit .harbour').getBoundingClientRect(),copy=$('#visit .wrap').getBoundingClientRect()
      if(all('.harbour').length!==1||Math.abs(art.top-copy.top)>2||Math.abs(art.bottom-copy.bottom)>2||Math.abs(art.bottom-$('footer').getBoundingClientRect().top)>2||parseFloat(getComputedStyle($('.footContent')).paddingTop)>0)errors.push('shared invitation scene')
      for(const link of all('#visit a')){
       const r=link.getBoundingClientRect(),tower=$('#visit .lighthouse').getBoundingClientRect()
       if(r.right>tower.left&&r.bottom>tower.top&&r.top<tower.bottom)errors.push('beacon overlap')
      }
     }
     if(all('.choices,.explore').some(track=>!track.hasAttribute('data-positioned')||track.querySelectorAll('[aria-pressed=true]').length!==1))errors.push('selection state')
     if(all('.choices button,.explore button,#language').some(el=>el.scrollWidth>el.clientWidth+2))errors.push('clipped choice')
     if(location.hash==='#home'){
      const images=all('#album .galleryTile img')
      if(images.length!==20||new Set(images.map(i=>i.src)).size!==20||images.filter(i=>i.offsetWidth).length!==(innerWidth<=760?5:20))errors.push('album grid')
      const [mainPhoto,smallPhoto]=all('.heroPhotos img').map(i=>i.getBoundingClientRect())
      if(innerWidth>760&&(mainPhoto.width<=smallPhoto.width||mainPhoto.top>=smallPhoto.top||mainPhoto.left<$('.intro').getBoundingClientRect().right))errors.push('hero composition')
      if($('.intro a').hash!=='#request'||$('.intro a').dataset.purpose!=='0')errors.push('viewing CTA')
      const people=all('.teacher'),listed=teachersForCampus(state.campus)
      if(people.length!==listed.length||people.some((card,i)=>card.querySelector('.teacherName').textContent!==listed[i].title||card.querySelector('dd').textContent!==(english?en.roles[staff.indexOf(listed[i])]:listed[i].role)))errors.push('staff directory')
      if(Math.abs($('#team').offsetHeight-innerHeight/2)>2)errors.push('team height '+$('#team').offsetHeight)
      if(people.some(card=>card.querySelector('.profile').offsetWidth>card.clientWidth+1))errors.push('profile button width')
      if(innerWidth<=760&&all('.heroPhotos img').some(img=>img.getBoundingClientRect().top>=$('.intro h1').getBoundingClientRect().bottom))errors.push('hero backdrop')
      const row=$('#teamDirectory'),overflow=row.scrollWidth>row.clientWidth+1
      if(row.getBoundingClientRect().right>innerWidth||people.some(card=>card.scrollHeight>card.clientHeight+1||card.scrollWidth>card.clientWidth+1))errors.push('teacher overflow')
      if(people.some(card=>card.offsetTop!==people[0].offsetTop))errors.push('team wrapped')
      if(all('[data-staff-step]').some(button=>button.hidden===overflow)||overflow!==(row.tabIndex===0))errors.push('team scroll controls')
     }
     const cols=all('.footContact,.footColumn').map(el=>el.getBoundingClientRect())
     if(cols.length!==4||$('.signature').getBoundingClientRect().top<$('.footGrid').getBoundingClientRect().bottom-1)errors.push('footer placement')
     if(innerWidth>900&&cols.some((r,i)=>Math.abs(r.top-cols[0].top)>1||(i>0&&r.left<cols[i-1].right)))errors.push('footer alignment')
     if(innerWidth>680&&all('.footLinks').some(el=>!el.offsetHeight))errors.push('hidden links')
     if(!document.querySelector('footer [title=Zalo][aria-disabled=true]:not([href])'))errors.push('Zalo should be blank')
     if(document.querySelector('footer .footGrid').scrollWidth>document.documentElement.clientWidth)errors.push('footer overflow')
     if($('.navActions').getBoundingClientRect().right>document.documentElement.clientWidth)errors.push('header actions clipped')
     const over=[...document.querySelectorAll('main :is(h1,h2,h3,button:not(.profile),.wrap,.split),header a')].filter(x=>x.getBoundingClientRect().right>innerWidth+2)
     if(over.length)errors.push('clip '+over[0].outerHTML.slice(0,65))
     if(english){
      const text=document.querySelector('main').innerText.split('\\n').filter(x=>/[ạ-ỹđăươ]/i.test(x)&&!/Lương Yên|Trần Duy|Nguyễn|Phùng|Đặng|Thanh Hoài|Tết|Lê Thu|phở/.test(x))
      if(text.length)errors.push('locale '+text[0].slice(0,55))
     }
     return errors
    })()`)
    if(issues.length)failures.push({width,lang,route,issues})
    if(route!=='home'&&lang==='en'&&[1440,375].includes(width))await shot(route+'-'+width,width,width>700?.56:1)
    if(route==='home'&&lang==='vi')await shot('home-'+width,width,width>700?.61:1)
    if((width===1440&&lang==='vi')||(width===390&&lang==='en')){
     if(route==='home'){
      await go('gallery')
      await waitFor("all('#album img').filter(i=>i.offsetWidth).every(i=>i.complete&&i.naturalWidth)")
      await shot('album-'+width,width,width>700?.62:1)
     }
     const target={home:'news','co-so':'syllabus','tuyen-sinh':'fees','ho-tro':'calendar'}[route]
     await go(target)
     await shot(target+'-'+lang,width,width>700?.62:1)
    }
  }
 }
 console.log(width,'checked',JSON.stringify(failures.filter(f=>f.width===width)))
}
await go('home')
const assertions=[]
async function check(label,code){
 const ok=await js(code)
 assertions.push([label,!!ok])
 if(!ok)failures.push(label)
}
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:940,deviceScaleFactor:1,mobile:false})
await go('home')
await check('Language preference', "english && localStorage.getItem('columbus-language')==='en'")
await js("$('#language').click()")
await check('All class activities translated', "classes.every(c=>c.rows.every(r=>activities[r[1]]?.length===3))")
await check('Staff and partners', "all('.roster dt').length===teachersForCampus(state.campus).length&&all('#trust .marquee div:first-child img').length===8&&!$('#partners')")
await go('team')
await check('Campus options follow the school catalogue',"all('.teamCampus label').every((label,i)=>label.textContent===campuses[i][0])&&all('.teamCampus input').length===2&&$('.teamCampus input:checked').value==='0'")
await js("$('.profile').click()")
await check('Side credentials open', "$('.profile').getAttribute('aria-expanded')==='true'&&all('.profileInfo:not([hidden]) li').length===4")
await js("all('.profile').at(-1).click()")
await check('Last profile opens inward', "all('.profileInfo:not([hidden])').length===1&&$('.teacher:last-child .profileInfo').getBoundingClientRect().left>0")
await js("all('.profile').at(-1).click()")
await check('Profile closes on repeat click', "!$('.profileInfo:not([hidden])')")
// Exercise a larger roster without changing the school's staff records.
await js("$('.roster').append(...all('.teacher').map(card=>card.cloneNode(true)));bindRoster()")
await check('Extra teachers stay in one row', "all('.teacher').every(card=>card.offsetTop===$('.teacher').offsetTop)&&all('[data-staff-step]').every(button=>!button.hidden)&&Math.abs($('#team').offsetHeight-innerHeight/2)<2")
await js("all('[data-staff-step]')[1].click()")
await waitFor("$('#teamDirectory').scrollLeft>=all('.teacher')[1].offsetLeft-all('.teacher')[0].offsetLeft-1&&$('[data-staff-step]').getAttribute('aria-disabled')==='false'")
await check('Staff arrow scrolls', "$('#teamDirectory').scrollLeft>0&&$('[data-staff-step]').getAttribute('aria-disabled')==='false'")
await js("$('#teamDirectory').focus({preventScroll:true})")
await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowLeft',code:'ArrowLeft',windowsVirtualKeyCode:37})
await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowLeft',code:'ArrowLeft',windowsVirtualKeyCode:37})
await waitFor("$('#teamDirectory').scrollLeft<=1&&$('[data-staff-step]').getAttribute('aria-disabled')==='true'")
await check('Staff keyboard navigation', "$('#teamDirectory').scrollLeft<=1&&$('[data-staff-step]').getAttribute('aria-disabled')==='true'")
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
await js("for(const card of all('.teacher'))all('[data-staff-step]')[1].click()")
await wait(120)
await check('Last teacher reachable with reduced motion', "Math.abs($('.teacher:last-child').getBoundingClientRect().right-$('#teamDirectory').getBoundingClientRect().right)<2&&all('[data-staff-step]')[1].getAttribute('aria-disabled')==='true'")
await send('Emulation.setEmulatedMedia',{features:[]})
await js("$('.teamCampus input').focus()")
await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39})
await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39})
await check('Campus change resets the staff row', "$('#teamDirectory').scrollLeft===0&&all('[data-staff-step]').every(button=>button.hidden)")
await check('Second team fits half a screen', "Math.abs($('#team').offsetHeight-innerHeight/2)<2")
await check('Keyboard campus choice changes personnel', "state.campus===1&&all('.teacherName').map(el=>el.textContent).join()===staff.filter(p=>p.campusId===1).map(p=>p.title).join()")
await check('Team section contains only heading, selector and personnel', "!!$('#team h2 + .teamTools .teamCampus')&&!$('#team p, #team a')")
await js("$('#language').click()")
await check('Team selection and translated roles survive locale change',"english&&$('.teamCampus input:checked').value==='1'&&all('.teacherRole').every((el,i)=>el.textContent===en.roles[staff.indexOf(teachersForCampus(1)[i])])")
await check('Every teacher has one campus', "campuses.every((_,i)=>teachersForCampus(i).length>0)&&staff.every(p=>Number.isInteger(p.campusId)&&campuses[p.campusId])")
await send('Runtime.evaluate',{expression:"Promise.all(all('.portrait img').map(img=>img.decode()))",awaitPromise:true})
await check('Second campus portraits load',"all('.portrait img').every(im=>im.naturalWidth>0)")
await js("all('.teamCampus label')[0].click();$('#language').click()")
await check('Sun Ancora restored', "state.campus===0&&all('.teacherName').map(el=>el.textContent).join()===staff.filter(p=>p.campusId===0).map(p=>p.title).join()")
await go('home')
await check('All four header destinations', "all('.navitem>a').map(x=>x.hash).join(',')==='#home,#co-so,#tuyen-sinh,#ho-tro'")
await check('Joined admissions links', "all('.navActions a').map(a=>a.hash).join()==='#registration,#calendar'&&!!$('.navActions [data-purpose]')")
await check('Every section menu has its own school photo', "new Set(all('header .submenu img').map(i=>i.src)).size===4")
await js("$('.navitem>a').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}))")
await check('Desktop keyboard opens first section', "!$('#sub0').hidden&&document.activeElement===$('#sub0 a')")
await js("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))")
await check('Desktop Escape returns to disclosure', "$('#sub0').hidden&&document.activeElement===$('[data-toggle]')")
await check('Six stops match class order', "all('.landing').length===classes.length&&all('.landing').every((el,i)=>el.textContent.includes(classes[i].name)&&el.textContent.includes(classes[i].age))")
for(let i=0;i<6;i++){
 await js("all('.landing')["+i+"].click()")
 await wait(100)
 await check('River timetable '+i, "state.room==="+i+"&&location.hash==='#day'&&$('#dayBody h3').textContent.includes(classes["+i+"].name)&&all('[data-room]')["+i+"].getAttribute('aria-pressed')==='true'")
}
await go('home')
await js('render(true)')
await wait(140)
await check('Deck starts stacked', "!!$('.reasonDeck.awaiting')&&Math.abs(all('.reasonCard')[0].getBoundingClientRect().left-all('.reasonCard')[3].getBoundingClientRect().left)<90")
await go('why')
await waitFor("!!$('.reasonDeck.dealt')")
await waitFor("getComputedStyle($('.reasonCard')).transform==='none'")
await check('Cards separate into reading order', "all('.reasonCard').every((c,i,cards)=>i===0||c.getBoundingClientRect().left>cards[i-1].getBoundingClientRect().right-1)")
await check('Four photo cards open on arrival', "!!$('.reasonDeck.dealt')&&all('#why .reasonCard').length===4&&all('#why .reasonCard').every((el,i)=>el.querySelector('h3').textContent===pair(reasons[i])&&el.querySelector('img').alt&&el.querySelector('p').textContent===pair(reasons[i].slice(2)))")
await check('Four About illustrations above the timetable', "!!$('#about + #day')&&!$('#why details,#about details')&&all('#values .principle').length===4&&all('#values .principle').every(el=>el.querySelector('svg')&&el.querySelector('h3'))")
await go('about')
await waitFor("!!$('.principle.dealt')")
await check('Mission and values use three and four illustrated steps', "!!$('.principle.dealt')&&all('#values ol li svg').length===3&&all('#values ul li svg').length===4")
await check('River joins after rearranging the homepage',`(()=>{
 const parts=all('.valley,.bank,.turnArt,.mouth')
 return parts.length===15&&parts.slice(1).every((el,i)=>Math.abs(el.getBoundingClientRect().top-parts[i].getBoundingClientRect().bottom)<4)
})()`)
await js("all('[data-room]')[0].click()")
await go('home')


await check('Single strip with bilingual captions', "all('.marquee').length===1&&all('.marquee>div:first-child figcaption').every(x=>x.textContent.trim())&&$('#home').nextElementSibling.id==='trust'")
await go('partners')
await check('Former partner link resolves to accreditation', "resolveRoute().key==='trust'&&Math.abs($('#trust').getBoundingClientRect().top-$('header').offsetHeight)<40")
await go('home')
for(const width of [1440,390]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:width===1440?940:842,deviceScaleFactor:1,mobile:false})
 await wait(150)
 await js('scrollTo(0,0)')
 await wait(80)
 const position=()=>js("(()=>{const r=$('.boat').getBoundingClientRect();return [r.x+r.width/2,r.y+scrollY+r.height*157/180,r.width]})()")
 const first=await position()
 await js('scrollTo(0,180)')
 await wait(100)
 const second=await position()
 await check('Boat moves downstream '+width, String(second[0]>first[0]&&second[1]>first[1]))
 await js("scrollTo(0,315)")
 await wait(100)
 const downstream=await position()
 await check('Boat continues downstream '+width, String(Math.hypot(downstream[0]-second[0],downstream[1]-second[1])>1))
 await js("scrollTo(0,0)")
 await wait(100)
 const start=await position()
 await check('Boat reverses '+width, String(Math.hypot(start[0]-first[0],start[1]-first[1])<1))
 await js("scrollTo(0,$('.bend1').getBoundingClientRect().top+$('.bend1').offsetHeight*.5-innerHeight*.55)")
 await shot('voyage-'+width,width,width===1440?.68:1)
 const bend=await position()
 await check('Over first crossing '+width, String(bend[0]>width*.25&&bend[0]<width*.75))
 await js("scrollTo(0,document.documentElement.scrollHeight)")
 await shot('arrival-'+width,width,width===1440?.62:1)
 const end=await position()
 const harbour=await js("(()=>{const m=$('.mouth').getBoundingClientRect();return [m.width,scrollY+m.bottom,$('.signature').getBoundingClientRect().top+scrollY,$('.footGrid').getBoundingClientRect().top+scrollY]})()")
 await check('Boat arrives in open water '+width, String(end[0]>harbour[0]*.08&&end[0]<harbour[0]*.13&&Math.abs(end[1]-harbour[1])<7))
 await check('Boat clears wordmark and contact controls '+width,String(end[1]+end[2]*.15<Math.min(harbour[2],harbour[3])))
 await js("scrollTo(0,0)")
}
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:940,deviceScaleFactor:1,mobile:false})
await go('trust')
await shot('credentials',1440,.65)
await go('day')
await js("all('button[data-room]')[3].click()")
await check('Timetable', "state.room===3&&all('.timeline li').length===classes[3].rows.length")
await shot('day',1440,.57)
await check('Photo changes at every step', "classes.every(c=>c.rows.every(([,task],i)=>dayScenes[activities[task][2]]&&dayPhotos[activityScene(task)[0]]&&(!i||activityScene(task)[0]!==activityScene(c.rows[i-1][1])[0])))")
for(const width of [375,1440]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:width===375?812:940,deviceScaleFactor:1,mobile:false})
 await wait(170)
 for(const [label,fraction] of [['start',0],['mid',.46],['last',1],['release',1.15],['reverse',.26]]){
  await js("scrollBy(0,$('.dayTrack').getBoundingClientRect().top-$('header').offsetHeight+parseFloat($('.dayTrack').style.getPropertyValue('--day-scroll'))*"+fraction+")")
  await wait(140)
  await check('Timetable '+width+' '+label,`(()=>{
   const top=$('.dayStage').getBoundingClientRect().top-$('header').offsetHeight
   const row=$('.timeline [aria-current]'),view=$('.dayWindow').getBoundingClientRect()
   const block=row.getBoundingClientRect()
   return (${fraction}>1?top<-50:Math.abs(top)<2)&&all('.timeline [aria-current]').length===1
    &&all('.timeline li').indexOf(row)===Math.round(Math.min(1,${fraction})*(classes[state.room].rows.length-1))
    &&block.top>=view.top-2&&block.bottom<=view.bottom+2
    &&$('.dayFrames [aria-hidden=false]').dataset.picture===row.dataset.scene
  })()`)
  if(label==='mid')await shot('timetable-'+width,width,width===375?1:.66)
 }
}
await js("all('button[data-room]')[5].click()")
await wait(130)
await check('Class switch starts at arrival', "state.room===5&&!!$('.timeline li:first-child[aria-current]')")

await check('Fixed section palette', "!$('#theme')&&!!$('.hero.night')&&!!$('#visit.night')&&['why','day','about'].every(id=>!$('#'+id).classList.contains('night'))")
await go('home')
await shot('night',1440,.62)
await go('team')
await send('Runtime.evaluate',{expression:"Promise.all(all('.portrait img').map(img=>img.decode()))",awaitPromise:true})
await check('All portraits load', "all('.portrait img').length===teachersForCampus(state.campus).length&&all('.portrait img').every(im=>im.naturalWidth>0)")
await check('Night team text and glass', "!$('.teacher')||getComputedStyle($('.teacher')).backdropFilter.includes('blur')&&getComputedStyle($('.teacherName')).color!==getComputedStyle(document.body).backgroundColor")
await go('home')
await check('Automatic motion without a navbar control', "!$('#pause,[data-motion]')&&['.sail','.clouds','.flag','.marquee div'].every(q=>getComputedStyle($(q)).animationName!=='none'&&getComputedStyle($(q)).animationPlayState==='running')")
await js("$('.paper').click()")
await wait(130)
await check('Article opens',"!!$('#article')&&$('h1').textContent===posts[0].title")
await go('chuong-trinh/1')
await check('Legacy Cambridge link',"state.leaf===1 && !all('.spread')[1].hidden")
await js("$('#book').focus();$('#book').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))")
await check('Book arrow key',"state.leaf===2&&!all('.spread')[2].hidden")
await js("$('[data-turn]').click()")
await check('Previous page',"state.leaf===1")
await js("$('#language').click()")
await check('Locale preserves book and route',"english && state.leaf===1&&location.hash==='#chuong-trinh/1'&&$('#bookCount').textContent==='2 / 4'")
await check('Printable syllabus link', "!!document.querySelector('a[href=\"syllabus-en.html\"]')")
await go('chuong-trinh/2')
await check('Clubs separate from four curriculum pages',"!!$('#clubs')&&all('.bookNav button').length===4&&!$('.bookNav').textContent.includes('Clubs')")
await js("all('#clubs summary')[0].click();all('#clubs summary')[1].click()")
await check('One open club', "all('#clubs details[open]').length===1&&all('#clubs details')[1].open")
await check('Clubs enter and float', "!!$('.clubSketch.mediaArrival')&&getComputedStyle($('.clubTile')).animationName==='clubFloat'")
const artOrder=await js("all('.clubSketch').map(x=>x.src).join()")
await js("$('#language').click();$('#language').click()")
await check('The same club is open after translation', "all('.clubTile')[1].open&&all('.clubSketch').map(x=>x.src).join()==="+JSON.stringify(artOrder))
for(const [key,id] of [['campuses','campusGallery'],['kitchen','kitchenView']]){
 await go(key)
 await wait(220)
 const first='#'+id+' .galleryTile'
 await check(key+' enters on scroll', "!!$('"+first+".mediaArrival')")
 await js("$('"+first+"').focus();$('"+first+"').click()")
 await check(key+' full image and keyboard focus',"!!$('.galleryViewer:modal')&&document.activeElement===$('.galleryClose')&&$('.galleryViewer img').src===$('"+first+" img').src")
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowLeft',code:'ArrowLeft',windowsVirtualKeyCode:37})
 await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowLeft',code:'ArrowLeft',windowsVirtualKeyCode:37})
 await check(key+' wraps to sixth image', "$('.galleryViewer img').src===all('"+first+" img')[5].src")
 await js("$('.galleryNext').click()")
 await check(key+' next image', "$('.galleryViewer img').src===$('"+first+" img').src")
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27})
 await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27})
 await wait(90)
 await check(key+' Escape restores gallery focus',"!$('.galleryViewer')&&document.activeElement===$('"+first+"')")
}
await go('campuses')
await check('All 16 campus and room choices have unique grids',`(()=>{
 const sets=new Set()
 for(const [i,campus] of campuses.entries()){
  all('#campuses button[data-campus]')[i].click()
  const firstPhotos=new Set()
  for(const [j,zone] of zones.entries()){
   all('[data-zone]')[j].click()
   const photos=all('#campusGallery img').map(img=>img.src)
   if(new Set(photos).size!==6||!photos.every((url,k)=>url.endsWith(gallerySets.campus[i][zone[4]][k][0])))return false
   if($('#roomInfo h3').textContent!==pair(zone)||all('[data-zone][aria-pressed=true]').length!==1)return false
   firstPhotos.add(photos[0])
   sets.add(photos.join())
  }
  if(firstPhotos.size!==zones.length)return false
 }
 return sets.size===campuses.length*zones.length
})()`)
await js("all('#campuses button[data-campus]')[0].click();all('[data-zone]')[0].click()")
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false})
await go('gallery')
await check('Mobile album visits every photo in groups of five',`(()=>{
 const seen=new Set()
 for(let i=0;i<4;i++){
  const page=all('#album img').filter(img=>img.offsetWidth)
  if(page.length!==5)return false
  page.forEach(img=>seen.add(img.src))
  all('[data-album-step]')[1].click()
 }
 return seen.size===20&&albumPage===0
})()`)
await js("all('[data-album-step]')[0].click();all('#album .galleryTile')[19].click();$('.galleryNext').click()")
await check('Full album viewer wraps on mobile', "$('.galleryViewer img').src===$('#album img').src")
await js("$('.galleryClose').click()")
await wait(100)
await check('Album restores focus on page four', "document.activeElement===all('#album .galleryTile')[19]")
await js("all('[data-album-step]')[1].click()")
await go('home')
await js("$('.intro a').click()")
await wait(160)
await check('Viewing CTA selects a visit',"!!$('#enquiry')&&state.purpose===0&&location.hash==='#request'")
await js('state.purpose=1')
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:940,deviceScaleFactor:1,mobile:false})
await go('co-so/0')
const firstCampus=await js("all('.schoolGallery').map(g=>g.querySelector('img').src)")
await go('co-so/1')
await check('Both campus galleries switch images', "all('.schoolGallery').every((g,i)=>g.querySelector('img').src!=="+JSON.stringify(firstCampus)+"[i])")
await js("all('[data-zone]')[1].click();all('[data-meal]')[2].click();all('[data-age]')[2].click()")
await check('Second campus, library and menu',"state.campus===1&&$('#roomInfo').textContent.includes('Library')&&$('#mealList').textContent.includes('Shrimp')&&state.age===2")
await check('Dining follows the curriculum and precedes safety',"!!$('#journey + #meals + #kitchen + #safety')&&all('.foodStory svg').length===2")
await check('All five illustrated menus match the ingredient data',`all('[data-meal]').every((button,i)=>{
 button.click()
 const food=menuHighlights[i]
 return state.meal===i&&all('#mealList .course svg').length===4&&$('#ingredientFacts').textContent.includes(pair(food.name))&&all('.ingredient dd').every((v,k)=>v.textContent===food[['carbs','protein','fat','fibre'][k]]+' g')
})`)
await js("$('.ingredient summary').click();all('[data-meal]')[0].click()")
await check('Nutrition stays collapsed across days',"!$('.ingredient').open&&$('#ingredientFacts').textContent.includes('Green cabbage')")
await js("$('.ingredient summary').click();$('#language').click()")
await check('Nutrition translates and remains open', "$('.ingredient').open&&$('#ingredientFacts').textContent.includes('Bắp cải xanh')")
await js("$('#language').click()")
await check('Campus selectors share the selected kitchen',`[0,1].every(i=>{
 all('#kitchen [data-campus]')[i].click()
 return state.campus===i&&$('#kitchenView figcaption').textContent.includes(campuses[i][0])&&all('#campuses [data-campus]')[i].getAttribute('aria-pressed')==='true'
})`)
await js("all('#campuses button[data-campus]')[0].click()")
await check('Explorer also updates kitchen', "$('#kitchenView figcaption').textContent.includes(campuses[0][0])&&$('#kitchen [data-campus]').getAttribute('aria-pressed')==='true'")
await js("all('#campuses button[data-campus]')[1].click();all('[data-meal]')[2].click()")
await shot('facilities',1440,.58)
await go('tuyen-sinh')
await check('Fee sources',"all('#fees table').length===7&&$('#fees').textContent.includes('156.000.000')&&$('#registration').textContent.includes('non-refundable')")
await check('Admissions conditions', "all('#registration details li').length===6")
await go('calendar')
await js("$('#enquiry').requestSubmit()")
await check('Trial needs date',"$('#chosen').hasAttribute('aria-invalid')")
await js("state.month=7;$('#month').innerHTML=monthView()")
await check('School holiday disabled', "document.querySelector('[data-date=\"2027-01-01\"]').disabled")
await js("all('[data-month]')[1].click()")
await check('Navigate calendar',"state.month===8")
await js("all('[data-month]')[0].click();$('[data-date]:enabled').click()")
await check('Calendar highlights selected date', "!!$('.calendarGrid[data-positioned] button[aria-pressed=true]')")
await check('Pick date', "state.date.startsWith('2027-01')&&$('#chosen').textContent.includes('January')")
await js("$('#enquiry').elements.parent.value='Test';$('#enquiry').elements.phone.value='123';$('#enquiry').requestSubmit()")
await check('Reject invalid phone',"$('#enquiry').elements.phone.getAttribute('aria-invalid')==='true'")
await js("$('#language').click()")
await check('Form survives locale change',"!english&&$('#enquiry').elements.parent.value==='Test'&&$('#enquiry').elements.phone.value==='123'&&state.date.startsWith('2027')")
await js("window.savedDraft='';openDraft=uri=>{window.savedDraft=uri};$('#enquiry').elements.phone.value='0900000000';$('#enquiry').requestSubmit()")
await check('Email handoff intercepted locally', "window.savedDraft.startsWith('mailto:'+school.email)&&decodeURIComponent(window.savedDraft).includes('Test')&&$('#feedback').textContent.includes('gửi thư')")
await js("$('.navActions a').click()")
await waitFor("location.hash==='#registration'&&!!$('#registration')")
await js("$('.navActions a:last-child').click()")
await waitFor("location.hash==='#calendar'&&!!$('#enquiry')")
await check('Trial action prepares the booking form', "state.purpose===1&&$('#enquiry').elements.purpose.value==='1'")
// Check motion during a change and the final alignment after rapid input.
await go('co-so')
await wait(450)
await check('Moving surfaces on facilities controls', "all('.choices,.explore').every(t=>{const style=getComputedStyle(t,'::before');return style.transitionProperty.includes('transform')&&parseFloat(style.transitionDuration)>0})")
await js("all('[data-zone]')[0].click()")
await wait(430)
await js("const firstZone=all('[data-zone]')[0];firstZone.focus();firstZone.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}))")
await check('Keyboard moves down one amenity row', "state.zone===4&&document.activeElement===all('[data-zone]')[4]")
await check('Amenity highlight glides', "$('.explore').getAnimations({subtree:true}).some(a=>a.transitionProperty==='transform')")
await js("all('[data-zone]')[5].click();all('[data-zone]')[7].click();$('#campuses [data-campus][aria-pressed=false]').click()")
await waitFor("!all('.choices,.explore').some(t=>t.getAnimations({subtree:true}).some(a=>a.transitionProperty==='transform'))")
await check('Rapid selections land on the right buttons', `state.zone===7&&all('.choices,.explore').every(t=>{
 const m=new DOMMatrix(getComputedStyle(t,'::before').transform)
 const b=t.querySelector('[aria-pressed=true]')
 return Math.abs(m.m41-b.offsetLeft)<1.1&&Math.abs(m.m42-b.offsetTop)<1.1
})`)
// Scroll through every route, including the long river, in view-height increments.
for(const route of ['home','co-so','tuyen-sinh','ho-tro']){
 await go(route)
 const audit=await send('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
  const paint=()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done))))
  const seen=new Set(),issues=new Set()
  for(let top=0;top<document.documentElement.scrollHeight;top+=innerHeight*.78){
   scrollTo(0,top)
   await paint()
   const media=all('main img, footer img, .landmark, .rushes, .valley .academy, .valley .grove, .valley .bridge, .foodStory svg, .course svg, .lighthouse')
   for(const el of media){
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)continue
    seen.add(el)
   }
   if(scrollY+innerHeight>=document.documentElement.scrollHeight-1)break
  }
  await paint()
  for(const el of seen){
   if(!el.closest('.mediaArrival'))issues.add('No movement for '+el.outerHTML.slice(0,90))
   if(el.tagName==='IMG'&&(!el.complete||!el.naturalWidth))issues.add('Unloaded '+el.src.slice(0,120))
  }
  for(const el of all('svg use')){
   const ref=el.getAttribute('href')
   if(ref?.startsWith('#')&&!document.getElementById(ref.slice(1)))issues.add('Missing symbol '+ref)
  }
  if(!$('.lightshaft.mediaArrival'))issues.add('Missing beam')
  return {count:seen.size,issues:[...issues]}
 })()`})
 if(audit.exceptionDetails)throw Error(audit.exceptionDetails.exception.description)
 const {count,issues}=audit.result.value
 console.log(route,'artwork seen',count,issues)
 if(issues.length||!count)failures.push({route,issues})
}
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
await go('syllabus')
await check('Reduced imagery and clubs', "!$('.mediaArrival')&&getComputedStyle($('.clubTile')).animationName==='none'&&getComputedStyle($('.clubSketch')).opacity==='1'")
await check('Reduced selectors', "all('.choices,.explore').every(t=>parseFloat(getComputedStyle(t,'::before').transitionDuration)===0)")
await check('Reduced book',"all('.spread:not([hidden])').length===1&&$('.bookNav').offsetHeight>0")
await go('home')
await check('Reduced deck and values', "!$('#why .awaiting,#about .awaiting')&&getComputedStyle($('.reasonCard')).transform==='none'&&getComputedStyle($('.principle')).opacity==='1'")
await check('Reduced boat and sponsors',"getComputedStyle($('.sail')).animationName==='none'&&getComputedStyle($('.marquee div')).animationName==='none'")
await send('Emulation.setDeviceMetricsOverride',{width:375,height:842,deviceScaleFactor:1,mobile:false})
await check('Mobile river is connected', "Math.abs($('.valley').getBoundingClientRect().bottom-$('.bank').getBoundingClientRect().top)<4")
await js("scrollTo(0,document.body.scrollHeight)")
await shot('river-footer',375,1)
await js("scrollTo(0,0)")
await js("$('#menu').click();all('[data-toggle]')[1].click()")
await shot('menu',375,1)
await check('Mobile campus photo visible', "$('#sub1 img').naturalWidth>0&&$('#sub1 img').getBoundingClientRect().height>0")
await check('Mobile dropdown',"!!$('#links.open')&&!$('#sub1').hidden")
await js("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))")
await check('Escape and focus return',"!$('#links.open')&&document.activeElement===$('#menu')")
await go('syllabus')
await check('Mobile curriculum selector',"all('.spread:not([hidden])').length===1&&all('.bookNav button').length===4")
// Verify the shared shore on a route without a river and exercise both panels.
await go('ho-tro')
await js('scrollTo(0,document.documentElement.scrollHeight)')
await check('Support sky blends into the shared shore', "getComputedStyle($('#parents')).backgroundImage.includes('gradient')&&!!$('.lighthouse')&&!$('.boat')")
await js("$('.channels details:last-child summary').click()")
await check('Two campus phone numbers', "all('.channels details[open] a').length===2&&all('.channels details[open] a').every((a,i)=>a.protocol==='tel:'&&a.href.endsWith(campuses[i][2].replaceAll(' ','')))")
await js("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))")
await check('Phone menu Escape and focus', "!$('.channels details[open]')&&document.activeElement===$('.channels details:last-child summary')")
await go('bai-viet/0')
await check('Article shore and home link', "!!$('#article')&&!!$('.lighthouse')&&$('.signature').hash==='#home'&&!$('.boat')")
await js("$('.signature').click()")
await wait(120)
await check('Signature returns home', "location.hash==='#home'&&!!$('.boat')")
await js("scrollTo(0,document.documentElement.scrollHeight)")
await check('Mobile directory defaults to three collapsed groups', "all('.footToggle').length===3&&all('.footLinks').every(el=>!el.offsetHeight)")
await js("all('.footToggle')[2].click()")
await check('Campus maps, phone and school email', "$('#foot-campuses').offsetHeight>0&&all('#foot-campuses a').length===4&&$('.schoolEmail').href==='mailto:'+email&&all('.campusInfo a:last-child').every(a=>a.hostname==='www.google.com'&&a.href.includes('/maps/'))")
await js("$('#footLanguage').click()")
await check('Footer language preserves open group and focus', "english&&$('#foot-campuses').offsetHeight>0&&document.activeElement===$('#footLanguage')")
await js("$('#footLanguage').click();$('#foot-campuses a').focus();document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))")
await check('Escape closes and restores focus', "!english&&!$('#foot-campuses').offsetHeight&&document.activeElement===all('.footToggle')[2]")
await js("all('.footToggle')[0].click();$('#foot-explore a[href=\"#day\"]').click()")
await wait(150)
await check('Footer timetable link', "location.hash==='#day'&&Math.abs($('#day').getBoundingClientRect().top-$('header').offsetHeight)<40")

await js('scrollTo(0,0)')

for(const [key,ids] of Object.entries(await js('legacy'))){
 for(const [index,id] of ids.entries()){
  await go(key+'/'+index)
  await check(key+'/'+index,"!!document.getElementById('"+id+"')")
 }
}
for(const lang of ['en','vi']){
 await send('Page.navigate',{url:pathToFileURL(resolve('dist/syllabus-'+lang+'.html')).href})
 await wait(320)
 await check('Curriculum footer '+lang, "document.documentElement.lang==='"+lang+"'&&!!document.querySelector('footer .lighthouse')&&document.querySelector('footer .signature').getAttribute('href')==='index.html#home'&&document.documentElement.scrollWidth<=innerWidth")
 await send('Emulation.setEmulatedMedia',{media:'print'})
 await check('Clean curriculum print '+lang, "getComputedStyle(document.querySelector('footer')).display==='none'&&getComputedStyle(document.querySelector('main')).backgroundImage==='none'")
 await send('Emulation.setEmulatedMedia',{media:'screen'})
}

console.log('Checks',assertions.length,failures)
fs.writeFileSync('evidence/results.json',JSON.stringify({assertions,failures},null,2))
if(failures.length)process.exitCode=1

ws.close()
}finally{browser.kill();browser.unref()}
