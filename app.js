const $=q=>document.querySelector(q)
const all=q=>[...document.querySelectorAll(q)]
const preference=matchMedia('(prefers-reduced-motion: reduce)')
const small=matchMedia('(max-width: 760px)')
let english=false
try{ english=localStorage.getItem('columbus-language')==='en' }catch{}
const state={page:-1,room:0,zone:0,campus:0,age:0,leaf:0,meal:0,month:initialMonth,date:'',purpose:1}
const destinations=[homepage,facilities,registration,support]
// Limit travel to the free space on either side of the desktop navigation.
const navbar=$('header')
let navTravel=0,lastShift=0
function spreadNavigation(){
 const shift=navTravel*Math.min(1,Math.max(0,scrollY/260))
 if(shift===lastShift)return
 lastShift=shift
 navbar.style.setProperty('--nav-shift',shift.toFixed(1)+'px')
}
function measureNavigation(){
 const links=$('#links')
 if(!links)return
 const style=getComputedStyle(links)
 navTravel=style.display==='flex'?Math.min(parseFloat(style.marginLeft),parseFloat(style.marginRight))*.82:0
 spreadNavigation()
}
const navObserver=new ResizeObserver(measureNavigation)
function bindNavigation(){
 navObserver.disconnect()
 navObserver.observe(navbar)
 navObserver.observe($('#links'))
 measureNavigation()
}
window.addEventListener('scroll',spreadNavigation,{passive:true})

function navigation(){
 return `<a class="brand" href="#home" aria-label="Columbus School"><img src="assets/logo.svg" alt="Columbus School" width="193" height="54"></a>
 <button id="menu" aria-expanded="false" aria-controls="links" aria-label="${tr('Trình đơn','Menu')}">☰</button>
 <nav id="links" aria-label="${tr('Điều hướng chính','Main navigation')}">
 ${map(catalogue,([id,vi,en,sections],i)=>`<div class="navitem">
 <a href="#${id}" ${state.page===i?'aria-current="page"':''}>${tr(vi,en)}</a>
 <button data-toggle="${i}" aria-expanded="false" aria-controls="sub${i}" aria-label="${tr('Các mục','Sections')} · ${tr(vi,en)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" stroke="currentColor" fill="none" stroke-width="2"/></svg></button>
 <div class="submenu" id="sub${i}" hidden>${map(sections,key=>link(key,pair(titles[key]),''))}</div></div>`)}</nav>
 <button id="language" aria-label="${tr('Switch to English','Đổi sang tiếng Việt')}"><span class="${english?'':'selected'}">VI</span> / <span class="${english?'selected':''}">EN</span></button>
 ${link('registration',tr('Tuyển sinh','Admissions'),'primary')}`
}
function collapse(){
 all('[data-toggle]').forEach(b=>b.setAttribute('aria-expanded',false))
 all('.submenu').forEach(x=>x.hidden=true)
}
function closeMenu(){
 collapse()
 $('#links')?.classList.remove('open')
 $('#menu')?.setAttribute('aria-expanded',false)
}
function updateBook(direction=0){
 if(!$('#book'))return
 const pill=$('.bookNav')
 pill.style.setProperty('--leaf',state.leaf)
 pill.style.setProperty('--col',state.leaf%2)
 pill.style.setProperty('--row',Math.floor(state.leaf/2))
 all('.spread').forEach((el,i)=>{
  el.hidden=state.leaf!==i
  if(!el.hidden&&!preference.matches&&direction&&el.animate){
   el.animate([{opacity:.45,transform:'perspective(1400px) rotateY('+direction*19+'deg)',transformOrigin:direction>0?'left':'right'},{opacity:1,transform:'perspective(1400px) rotateY(0deg)'}],{duration:360,easing:'ease-out'})
  }
 })
 $('#bookCount').textContent=(state.leaf+1)+' / '+bookOrder.length
 all('[data-leaf]:is(button)').forEach((b,i)=>b.setAttribute('aria-pressed',i===state.leaf))
 all('[data-turn]').forEach((b,i)=>b.setAttribute('aria-disabled',i?state.leaf===bookOrder.length-1:state.leaf===0))
}
function turn(i){
 if(i<0||i>=bookOrder.length)return
 const delta=i-state.leaf
 state.leaf=i
 updateBook(delta)
}
function resolveRoute(){
 let [key,index]=location.hash.slice(1).split('/')
 const n=Number(index)||0
 if(key==='bai-viet'&&posts[n])return {page:0,key:'article',index:n}
 if(Object.hasOwn(legacy,key)&&(!catalogue.some(c=>c[0]===key)||index!==undefined)){
   if(key==='co-so')state.campus=n===1?1:0
   if(key==='chuong-trinh'&&bookOrder.includes(n))state.leaf=bookOrder.indexOf(n)
   key=legacy[key][n]||legacy[key][0]
 }
 if(key==='partners')key='trust'
 if(key==='discover')key='why'
 if(key==='schedule')key='day'
 if(key==='main')key='home'
 if(key==='get-in-touch')return {page:state.page<0?3:state.page,key}
 const page=catalogue.findIndex(([id,,,ids])=>id===key||ids.includes(key))
 if(key==='health')return {page:1,key}
 if(key==='values')return {page:0,key}
 return page<0?{page:0,key:'home'}:{page,key}
}
function metadata(title){
 const lang=english?'en':'vi'
 document.documentElement.lang=lang
 document.title=title+' · Columbus School'
 $('meta[name="description"]').content=title+' · '+tr('Trường Mầm non Columbus School tại Hà Nội. Chương trình học, học phí và lịch học thử.','Columbus School in Hanoi. Explore preschool learning, tuition and trial days.')
 $('.skip').textContent=tr('Đến nội dung','Skip to content')
}
// Expand towards the roomier end of the row, leaving the portrait in place.
let activeTeacher=null,profilePinned=false
function closeProfile(){
 if(!activeTeacher)return
 activeTeacher.querySelector('.profile').setAttribute('aria-expanded','false')
 activeTeacher.querySelector('.profileInfo').hidden=true
 activeTeacher=null
 profilePinned=false
}
function showProfile(card,pin){
 if(activeTeacher!==card){
  closeProfile()
  const row=card.closest('#teamDirectory').getBoundingClientRect()
  const box=card.getBoundingClientRect()
  const left=box.left-row.left,right=row.right-box.right
  card.classList.toggle('openLeft',left>right)
  const stride=box.width+parseFloat(getComputedStyle(card.parentElement).columnGap)
  card.style.setProperty('--detail-width',Math.min(stride,Math.floor(Math.max(left,right)))+'px')
  card.querySelector('.profile').setAttribute('aria-expanded','true')
  card.querySelector('.profileInfo').hidden=false
  activeTeacher=card
 }
 profilePinned=pin
}
document.addEventListener('click',event=>{
 const card=event.target.closest('.teacher')
 if(!card||card===activeTeacher&&profilePinned)closeProfile()
 else showProfile(card,true)
})
document.addEventListener('focusin',event=>{
 if(activeTeacher&&!activeTeacher.contains(event.target))closeProfile()
})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape')closeProfile()
})
let rosterObserver
function bindRoster(){
 closeProfile()
 rosterObserver?.disconnect()
 const view=$('#teamDirectory')
 if(!view)return
 const [prev,next]=all('[data-staff-step]')
 const cards=view.querySelectorAll('.teacher')
 for(const card of cards){
  card.onpointerenter=e=>{
   if(e.pointerType==='mouse'&&!profilePinned)showProfile(card,false)
  }
  card.onpointerleave=()=>{if(activeTeacher===card&&!profilePinned)closeProfile()}
 }
 function update(){
  const end=view.scrollWidth-view.clientWidth
  prev.hidden=next.hidden=end<=1
  view.tabIndex=end>1?0:-1
  prev.setAttribute('aria-disabled',view.scrollLeft<=1)
  next.setAttribute('aria-disabled',view.scrollLeft>=end-1)
 }
 function move(step){
  if(cards.length<2)return
  const stride=cards[1].offsetLeft-cards[0].offsetLeft
  view.scrollBy({left:step*stride,behavior:preference.matches?'instant':'smooth'})
 }
 for(const button of [prev,next]){
  button.onclick=()=>{
   if(button.getAttribute('aria-disabled')!=='true')move(Number(button.dataset.staffStep))
  }
 }
 view.onkeydown=event=>{
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return
  event.preventDefault()
  move(event.key==='ArrowLeft'?-1:1)
 }
 view.onscroll=()=>{closeProfile();update()}
 view.scrollLeft=0
 rosterObserver=new ResizeObserver(()=>{closeProfile();update()})
 rosterObserver.observe(view)
 if(cards.length)rosterObserver.observe(cards[0])
 update()
}

let releaseSteps=()=>{}
function bindSteps(){
 releaseSteps()
 const stage=$('#registration .split')
 if(!stage)return
 const intro=stage.firstElementChild,list=$('.steps'),items=all('.steps li')
 const wrap=stage.parentElement
 let travel=0,overflow=0,top=0,active=-1
 function paint(){
  const progress=travel?Math.max(0,Math.min(1,(top-wrap.getBoundingClientRect().top)/travel)):0
  list.style.translate='0 '+(-overflow*progress)+'px'
  const next=travel?Math.round(progress*(items.length-1)):-1
  if(next===active)return
  items[active]?.removeAttribute('aria-current')
  items[next]?.setAttribute('aria-current','step')
  active=next
 }
 function measure(){
  top=$('header').offsetHeight+12
  const stacked=matchMedia('(max-width:980px)').matches
  const available=Math.min(innerHeight*.8,innerHeight-top-12)
  const height=available-(stacked?intro.offsetHeight+10:0)
  const pin=height>=170&&intro.offsetHeight<=available
  overflow=pin?Math.max(0,list.offsetHeight-height):0
  travel=pin?Math.max(overflow,list.offsetHeight*.65):0
  stage.classList.toggle('stepStage',pin)
  stage.style.setProperty('--step-height',Math.min(list.offsetHeight,height)+'px')
  wrap.style.setProperty('--step-travel',travel+'px')
  paint()
 }
 const observer=new ResizeObserver(measure)
 observer.observe(intro)
 observer.observe(list)
 window.addEventListener('resize',measure)
 window.addEventListener('scroll',paint,{passive:true})
 releaseSteps=()=>{
  observer.disconnect()
  window.removeEventListener('resize',measure)
  window.removeEventListener('scroll',paint)
 }
 measure()
}
function render(force=false){
 closeMenu()
 const previousCampus=state.campus
 const {page,key,index}=resolveRoute()
 const post=key==='article'?article(index):null
 const changed=force||page!==state.page||post||$('#article')
 state.page=page
 const alongRiver=page===0&&!post
 document.body.classList.toggle('riverside',alongRiver)
 if(changed){
  $('header').innerHTML=navigation()
  bindNavigation()
  $('footer').innerHTML=footer(alongRiver)
  $('#main').classList.toggle('night',!!post)
  $('#main').innerHTML=post?`<article id="article" class="wrap">${link('news',tr('← Bảng tin','← News'))}<h1>${post.title}</h1><small>${post.meta}</small><p class="lead">${post.desc}</p>${map(post.body,x=>'<p>'+x+'</p>')}</article>`:destinations[page]()
  // Use the one shared harbour behind the invitation, after the final river bank.
  $('#visit')?.append($('.harbour'))
  // Native disclosure groups keep keyboard and screen reader behaviour.
  const groups=new Map()
  for(const panel of all('main details')){
   const parent=panel.parentElement
   if(!groups.has(parent))groups.set(parent,'info-'+groups.size)
   panel.setAttribute('name',groups.get(parent))
  }
  bindSteps()
  bindRoster()
  bindDay()
  bindRiver()
 }else if(page===1&&state.campus!==previousCampus){
  $('#campusInfo').innerHTML=campusInfo()
  refreshCampusGalleries()
  pressed('campus',state.campus)
 }
 updateBook()
 metadata(post?.title||pair(titles[key]||catalogue[page].slice(1)))
 if(force)return
 const top=key===catalogue[page][0]||post
 let target=top?$('#main'):document.getElementById(key)||$('#main')
 target.setAttribute('tabindex','-1')
 target.focus({preventScroll:true})
 if(top)scrollTo(0,0)
 else target.scrollIntoView()
}
function setLocale(fromFooter=false){
 const nearest=fromFooter?$('#footLanguage'):all('main>section,main>article').filter(el=>el.getBoundingClientRect().top<=innerHeight*.4).at(-1)
 const offset=nearest?.getBoundingClientRect().top
 const data=$('#enquiry')?new FormData($('#enquiry')):null
 const expanded=all('.footToggle').map(el=>el.getAttribute('aria-expanded'))
 const folds=all('main>section').map(section=>Array.from(section.querySelectorAll('details'),x=>x.open))
 english=!english
 try{localStorage.setItem('columbus-language',english?'en':'vi')}catch{}
 render(true)
 all('main>section').forEach((section,i)=>{
  section.querySelectorAll('details').forEach((x,j)=>x.open=folds[i]?.[j]??x.open)
 })
 if(data)for(const [k,v] of data)$('#enquiry').elements[k].value=v
 all('.footToggle').forEach((el,i)=>el.setAttribute('aria-expanded',expanded[i]))
 $(fromFooter?'#footLanguage':'#language').focus({preventScroll:true})
 const replacement=nearest&&document.getElementById(nearest.id)
 if(replacement)scrollBy(0,replacement.getBoundingClientRect().top-offset)
}
function pressed(key,i){
 all('button[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset[key])===i))
}
function refreshCampusGalleries(){
 $('#campusGallery').innerHTML=schoolGallery('campus')
 $('#kitchenView').innerHTML=schoolGallery('kitchen')
}
const choicesMap={
 room:['dayBody',dayBody],campus:['campusInfo',campusInfo],age:['ageInfo',ageInfo],
 zone:['roomInfo',facilityInfo],meal:['mealList',mealList]
}
document.addEventListener('click',event=>{
 const el=event.target.closest('button,a')
 if(!event.target.closest('header'))closeMenu()
 if(!el)return
 const d=el.dataset
 if(el.id==='menu'){
  const open=$('#links').classList.toggle('open')
  collapse()
  el.setAttribute('aria-expanded',open)
  if(open)$('#links a').focus()
  return
 }
 if('toggle' in d){
  const sub=$('#sub'+d.toggle),opening=sub.hidden
  collapse()
  el.setAttribute('aria-expanded',opening)
  sub.hidden=!opening
  return
 }
 closeMenu()
 if(el.id==='language'||el.id==='footLanguage')setLocale(el.id==='footLanguage')
 if('grade' in d){
  state.room=Number(d.grade)
  pressed('room',state.room)
  $('#dayBody').innerHTML=dayBody()
  bindDay()
 }
 if('purpose' in d){
   state.purpose=Number(d.purpose)
   if('campus' in d)state.campus=Number(d.campus)
 }
 if(el.matches('a')){
  if(el.matches('.skip')){event.preventDefault();$('#main').focus();return}
  if(el.hash&&el.hash===location.hash){event.preventDefault();render()}
  return
 }
 for(const [key,[id,body]] of Object.entries(choicesMap)){
  if(key in d){
   if((key==='campus'||key==='zone')&&state[key]===Number(d[key]))continue
   state[key]=Number(d[key])
   pressed(key,state[key])
   document.getElementById(id).innerHTML=body()
   if(key==='room')bindDay(true)
   if(key==='campus')refreshCampusGalleries()
   if(key==='zone')$('#campusGallery').innerHTML=schoolGallery('campus')
   if(key==='meal')$('#ingredientFacts').innerHTML=ingredientFacts()
  }
 }
 if('leaf' in d)turn(Number(d.leaf))
 if('turn' in d)turn(state.leaf+Number(d.turn))
 if('month' in d){
  state.month+=Number(d.month)
  $('#month').innerHTML=monthView()
  const b=all('[data-month]').find(b=>b.dataset.month===d.month&&!b.disabled)||$('[data-month]:enabled')
  b.focus({preventScroll:true})
 }
 if('date' in d)selectDate(d.date)
 if(el.id==='clearDate')selectDate('')
})
document.addEventListener('focusin',e=>{
 if(!e.target.closest('header')||($('#links.open')&&!e.target.closest('nav,#menu')))closeMenu()
 else if(!e.target.closest('.navitem')?.querySelector('.submenu:not([hidden])'))collapse()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  const trigger=$('[data-toggle][aria-expanded="true"]')
  if(trigger){collapse();trigger.focus()}
  else if($('#links.open')){closeMenu();$('#menu').focus()}
 }
 if(e.target.closest('#book')&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   if(e.target.closest('.spread'))$('#book').focus({preventScroll:true})
   turn(state.leaf+(e.key==='ArrowRight'?1:-1))
   if(e.target.closest('.bookNav'))$('.bookNav [aria-pressed=true]').focus()
 }
})
document.addEventListener('change',event=>{
 if(event.target.name!=='teamCampus')return
 state.campus=Number(event.target.value)
 $('#teamDirectory').innerHTML=teamDirectory()
 bindRoster()
})
document.addEventListener('input',e=>{
 if(!e.target.closest('#enquiry'))return
 clearError()
 if(['purpose','campus'].includes(e.target.name))state[e.target.name]=Number(e.target.value)
})
document.addEventListener('submit',event=>{
 if(event.target.id==='enquiry'){event.preventDefault();submitRequest(event.target)}
})
preference.addEventListener('change',()=>updateBook())
small.addEventListener('change',()=>updateBook())
window.addEventListener('hashchange',()=>render())
render()
