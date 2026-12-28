const channelIcon = (path) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`

const campusLinks = map(campuses,([name,,number])=>{
  const digits=number.replaceAll(' ','')
  return `<a href="tel:${digits}">${name} · ${number}</a>`
})
function footerColumn(id,label,body){
 return `<div class="footColumn">
  <h3><span>${label}</span><button class="footToggle" aria-controls="foot-${id}" aria-expanded="false">${label}</button></h3>
  <div id="foot-${id}" class="footLinks">${body}</div>
 </div>`
}
function footer(alongRiver=false,root=''){
 const sections=map(footerGroups,([id,label,keys])=>footerColumn(id,pair(label),
  map(keys,key=>`<a href="${root}#${key}">${pair(titles[key])}</a>`)))
 const language=tr('English','Tiếng Việt')
 const switcher=root?`<a href="syllabus-${english?'vi':'en'}.html#footerMeta">${language}</a>`:
  `<button id="footLanguage" lang="${english?'vi':'en'}">${language}</button>`
 return `<div class="footContent">
 ${harbour(alongRiver)}
 <div class="footGrid">
  <div class="footContact">
   <h2>${tr('Liên hệ Columbus','Get in touch')}</h2>
   <a class="schoolEmail" href="mailto:${email}">${email}</a>
   <div class="channels">
    <a aria-label="${tr("Tìm Columbus School trên Facebook","Find Columbus School on Facebook")}" title="Facebook" href="https://www.facebook.com/search/pages/?q=Columbus%20School%20H%C3%A0%20N%E1%BB%99i">${channelIcon('M14 22V13H17L17.5 9.5H14V7.3Q14 5.6 15.8 5.6H18V2.3Q16.4 2 15 2Q10 2 10 7V9.5H7V13H10V22Z')}</a>
    <a aria-label="Gmail" title="Gmail" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}">${channelIcon('M2 5Q2 3 4 4L12 10L20 4Q22 3 22 5V20H18V10L12 14.5L6 10V20H2Z')}</a>
    <a title="Zalo" ${zaloUrl ? `href="${zaloUrl}"` : 'aria-disabled="true"'}>Zalo</a>
    <details name="channels"><summary aria-label="${tr("Điện thoại","Phone")}" title="${tr("Điện thoại","Phone")}">${channelIcon('M6 2L10 7L7.5 10Q9 14 14 16.5L17 14L22 18L20 22Q13 22 7 16T2 4Z')}</summary><div class="contactPanel">${campusLinks}</div></details>
   </div>
  </div>
  ${sections}
  ${footerColumn('campuses',tr('Cơ sở','Campuses'),map(campuses,(_,i)=>`<div class="campusInfo">${contact(i,true)}</div>`))}
  <div id="footerMeta">
   ${switcher}
   <small>© ${new Date().getFullYear()} Columbus School</small>
  </div>
 </div>
 <a class="signature" href="${root}#home" aria-label="Columbus School · ${tr("Trang chủ","Home")}"><span><img src="assets/crest.svg" alt=""></span>Columbus School</a>
 </div>${alongRiver?riverBoat:''}`
}

// Reusable controls use native buttons, links and disclosures.
const tr=(vi,en)=>english?en:vi
const pair=x=>x[+english]
function map(items,fn){return items.map(fn).join('')}
const link=(id,label,cls='more')=>`<a href="#${id}" class="${cls}">${label}</a>`
const photo=(name,alt='',cls='')=>`<img loading="lazy" class="photo ${cls}" src="assets/hero-${name}.webp" width="960" height="640" alt="${alt}">`
const icon=name=>`<img class="spot" loading="lazy" src="assets/${name}.png" alt="" width="60" height="60">`
const fold=(label,body,open=false)=>`<details ${open?'open':''}><summary>${label}</summary>${body}</details>`
const heading=id=>`<h2>${pair(titles[id])}</h2>`
// The same section colour is used for direct links and for scrolling.
const darkChapters=new Set(['trust','team','news','gallery','visit','campuses','registration','calendar','contact','jobs'])
function section(id,body,style=''){
 const side=riverSections.get(id)
 const alongRiver=state.page===0&&side!==undefined
 return `<section class="chapter ${darkChapters.has(id)?'night':''} ${style==='tint'&&alongRiver?'':style} ${alongRiver?(side?'riverRight':'riverLeft'):''}" id="${id}" tabindex="-1">${alongRiver?bank(side):''}<div class="wrap">${body}</div></section>`
}
function choices(key,items,selected){
 return `<div class="choices">${map(items,(x,i)=>`<button data-${key}="${i}" aria-pressed="${selected===i}">${x}</button>`)}</div>`
}
function requestLink(purpose,label=pair(purposes[purpose]),campus){
 return `<a class="primary" href="#${purpose===1?'calendar':'request'}" data-purpose="${purpose}" ${campus===undefined?'':'data-campus="'+campus+'"'}>${label}</a>`
}
function contact(i,inFooter=false){
 const [name,address,number]=campuses[i]
 const title=inFooter?`<h4>${name}</h4>`:`<h3>${name}</h3>`
 const location=`<p>${english?['03 Lương Yên, Hai Bà Trưng, Hanoi','Floors 1–2, C6 D’Capitale, 119 Trần Duy Hưng, Hanoi'][i]:address}</p>`
 const actions=`<a href="tel:${number.replaceAll(' ','')}">${number}</a> · <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Columbus School '+address)}">${tr('Bản đồ','Map')} ↗</a>`
 return title+location+actions
}
function invitation(){
 return section('visit',`<h2>${tr('Cùng con đến thăm Columbus','Come and visit Columbus')}</h2>${requestLink(0,tr('Đặt lịch tham quan','Arrange a visit'))} ${link('contact',tr('Liên hệ với trường','Contact the school'))}`,'invite')
}
function hero(){
 return `<section class="hero night" id="home">${landscape}
 <div class="intro"><h1>${tr('Hành trình','A journey of')} <em>${tr('hạnh phúc','joy')}<svg viewBox="0 0 345 17" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14Q126 -4 337 9Q348 10 336 13Q160 6 6 17Z" fill="#ffc229"/></svg></em></h1>
 <p>${tr('Trường Mầm non Columbus School · Hà Nội','Columbus School · Preschool in Hanoi')}</p>
 ${requestLink(0,tr('Đặt lịch tham quan','Arrange a visit'))}</div>
 <div class="heroPhotos">${map(homePhotos,([file,...alt])=>`<img src="assets/${file}" alt="${pair(alt)}" width="960" height="720">`)}</div>
 ${landing(0)}</section>`
}
function trust(){
 const logos=map(organisations,org=>`<figure>
  <img src="${org.logo}" alt="${org.title}" width="192" height="96">
  <figcaption>${pair(org.caption)}</figcaption>
 </figure>`)
 return section('trust',`${heading('trust')}
 <div class="marquee"><div>${logos}</div><div aria-hidden="true">${logos}</div></div>`)
}
function why(){
 return section('why',`<div class="split">${photo('kids-run',pair(album[0].slice(1)))}<div>${heading('why')}
 ${map(reasons,(x,i)=>fold(pair(x),'<p>'+pair(x.slice(2))+'</p>',i===0))}
 ${link('about',tr('Tầm nhìn và giá trị','Vision and values'))}</div></div>`,'tint')
}
function dayBody(){
 const c=classes[state.room]
 const scenes=c.rows.map(([,task])=>activityScene(task))
 const pictures=[...new Set(scenes.map(([name])=>name))]
 return `<div class="dayPhoto">
  <div class="dayFrames">${map(pictures,(name,i)=>`<img class="photo" data-picture="${name}" aria-hidden="${i!==0}" loading="lazy" width="960" height="640" src="assets/${name==='care'?'care.jpg':'hero-'+name+'.webp'}" alt="${pair(dayPhotos[name])}">`)}</div>
  <div class="dayCaption"><h3 aria-live="polite">${c.name} · ${english?c.age.replace('tháng','months').replace('tuổi','years'):c.age}</h3>
  ${link('meals',tr('Xem thực đơn trong tuần','Explore a sample menu'))}</div>
 </div>
 <div class="dayWindow">
  <ol class="timeline">${map(c.rows,([time,task],i)=>`<li data-scene="${scenes[i][0]}"${i===0?' aria-current="step"':''}>${icon(scenes[i][1])}<div><b>${time}</b><span>${activityName(task)}</span></div></li>`)}</ol>
 </div>`
}
function dayNote(){
 const {note}=classes[state.room]
 return note? `<p>${tr(note,note.split(': ')[0]+' · Extra English for children in the advanced programme.')}</p>`:''
}
function day(){
 return section('day',`<div class="dayTrack"><div class="dayStage">
  <div class="dayHead">${heading('day')}<p>${tr('Chọn lớp để xem nhịp sinh hoạt của con.','Choose a class to follow the day from arrival to collection.')}</p>
  ${choices('room',classes.map(c=>c.name),state.room)}</div>
  <div id="dayBody">${dayBody()}</div>
 </div></div><div id="dayNote">${dayNote()}</div>`)
}


function teamDirectory(){
 const people=teachersForCampus(state.campus)
 return `<dl class="roster">${map(people,person=>{
  const details=person.credentials?.length?person.credentials:staffCertifications
  const label=person.credentials?.length?tr('Bằng cấp và chứng chỉ','Qualifications'):tr('Chứng chỉ đội ngũ','Staff certifications')
  return `<div class="teacher">
   <dt><button class="profile" aria-expanded="false" aria-controls="details-${person.slotId}" aria-label="${person.title} · ${label}">
    <span class="portrait"><img src="assets/${person.portrait||person.slotId+'.svg'}" alt="" width="300" height="300" loading="lazy"><span class="profileMark" aria-hidden="true"></span></span>
    <span class="teacherName">${person.title}</span>
   </button></dt>
   <dd class="teacherRole">${tr(person.role,en.roles[staff.indexOf(person)])}</dd>
   <dd class="profileInfo" id="details-${person.slotId}" hidden>
    <strong>${label}</strong><ul>${map(details,item=>`<li>${pair(item)}</li>`)}</ul>
   </dd>
  </div>`
 })}</dl>`
}
function team(){
 const step=(direction,label)=>`<button type="button" class="circle" data-staff-step="${direction}" aria-controls="teamDirectory" aria-label="${label}" hidden>${direction<0?'←':'→'}</button>`
 return section('team',`<div class="teamIntro">
  ${heading('team')}
  <div class="teamTools">
   ${step(-1,tr('Giáo viên trước','Previous teacher'))}
   <div class="teamCampus" role="radiogroup" aria-label="${tr('Chọn cơ sở','Select campus')}">
    ${map(campuses,([name],i)=>`<label><input type="radio" name="teamCampus" value="${i}" aria-controls="teamDirectory" ${state.campus===i?'checked':''}><span>${name}</span></label>`)}
   </div>
   ${step(1,tr('Giáo viên tiếp theo','Next teacher'))}
  </div>
 </div>
 <div id="teamDirectory" role="region" aria-label="${tr('Danh sách giáo viên','Teaching staff')}" aria-live="polite" aria-atomic="true">${teamDirectory()}</div>`)
}

function article(i){
 const item=posts[i], [title,category,desc,body]=en.articles[i]
 return english?{title,meta:item.meta.split(' · ')[0]+' · '+category,desc,body:[body]}:item
}
function news(){
 const entries=posts.map((_,i)=>{
  const {title,meta,desc}=article(i)
  return `<a href="#bai-viet/${i}" class="${i<3?'paper':'story'}"><small>${meta}</small><h3>${title}</h3>${i<3?'<p>'+desc+'</p>':''}</a>`
 })
 return section('news',`${heading('news')}<div class="board">${entries.slice(0,3).join('')}</div>
 ${fold(tr('Các bài viết khác','More stories'),entries.slice(3).join(''))}${link('calendar',tr('Lịch sự kiện','School events'))}`)
}

function aboutSchool(){
 const values=english?en.values:about[1].blocks.map(b=>[b.title,b.text])
 return section('about',`<div class="split"><div>${heading('about')}<p>${tr(about[0].lead,'Little Explorers. Little Leaders.\n\nThe Columbus story begins with a star guiding a voyage. At this international preschool, Reggio Emilia and play-based learning encourage children to ask their own questions, build relationships and learn through purposeful play. The star stands for each child finding a direction. The crown represents confidence, kindness and responsibility. The waves are pages of a book, carrying children towards new discoveries.')}</p></div>
 <div id="values">${map(values,([title,text])=>fold(title,'<p>'+text+'</p>'))}</div></div>`)
}
function galleryContent(){
 const [src,vi,en]=album[state.image]
 return `<figure>${photo(src,tr(vi,en))}<figcaption>${state.image+1} / ${album.length} · ${tr(vi,en)}</figcaption></figure>`
}
function gallery(){
 return section('gallery',`<div class="between">${heading('gallery')}<div>${arrows('image')}</div></div><div id="album" aria-live="polite">${galleryContent()}</div>`,'tint')
}
function arrows(key){
 return [-1,1].map((n,i)=>`<button class="circle" data-${key}="${n}" aria-label="${i?tr('Tiếp theo','Next'):tr('Trước đó','Previous')}">${i?'→':'←'}</button>`).join('')
}
// Each crossing swaps banks. The table also determines which chapters share a bank.
const riverPlan=[
 ['trust',trust,1],['why',why,2],['day',day,3],['team',team],['news',news,4],
 ['about',aboutSchool,5],['gallery',gallery],['visit',invitation]
]
const riverSections=new Map(riverPlan.map(([id],i)=>{
 const crossings=riverPlan.slice(0,i).filter(([, ,grade])=>grade)
 return [id,crossings.length%2===0]
}))
function homepage(){
 return hero()+map(riverPlan,([id,view,grade],index)=>{
  if(!grade)return view()
  const from=darkChapters.has(id),to=darkChapters.has(riverPlan[index+1][0])
  return view()+bend(grade,riverSections.get(id),from,to)
 })
}
const pageHeading=(id,symbol)=>`<h1>${pair(titles[id])} <span aria-hidden="true">${symbol}</span></h1>`

function facilityInfo(){
 const x=zones[state.zone]
 return `<div class="focusRoom">${icon(x[4])}<div><h3>${pair(x)}</h3><p>${pair(x.slice(2))}</p></div></div>`
}
function campusInfo(){
 const rooms=english?['Nursery','Daycare','Pre School','Pre Kinder','Kinder','Art atelier','STEAM room','Gym','Music room','Pool','Dining room','Outdoor play area']:sites[state.campus].rooms
 return `${contact(state.campus)}<ul class="rooms">${map(rooms,r=>'<li>'+r+'</li>')}</ul>${requestLink(0,tr('Tham quan cơ sở','Visit this campus'),state.campus)}`
}
function campusSection(){
 return section('campuses',`${pageHeading('campuses','🧭')}<div class="split">
 <div><img class="care" src="assets/care.jpg" width="900" height="600" alt="${tr('Minh họa khu vui chơi, vệ sinh, ăn uống và y tế','Illustration of play, hygiene, dining and first aid spaces')}">
 <div class="explore">${map(zones,(x,i)=>`<button data-zone="${i}" aria-pressed="${i===state.zone}">${icon(x[4])}${pair(x)}</button>`)}</div>
 <div id="roomInfo" aria-live="polite">${facilityInfo()}</div></div>
 <div>${choices('campus',campuses.map(c=>c[0]),state.campus)}<div id="campusInfo" aria-live="polite">${campusInfo()}</div></div></div>`)
}
function mealList(){
 const day=state.meal
 return map(care[1].menu.rows,(r,i)=>{
  const dishes=english?en.meals[i][day]:r.cells[day].replace(/Dalat fresh milk|Vinamilk yogurt( Probi)?|Pineapple & carrot juice/g,'').split('\n').filter(Boolean).join(' · ')
  return `<div class="course">${mealArt(menuHighlights[day].art[i])}
   <div><h4>${tr(r.label,['Breakfast','Lunch','Afternoon meal','Afternoon snack'][i])}</h4><p>${dishes}</p></div>
  </div>`
 })
}
function ingredientFacts(){
 const food=menuHighlights[state.meal]
 const nutrients=[['carbs','Bột đường','Carbs'],['protein','Chất đạm','Protein'],['fat','Chất béo','Fat'],['fibre','Chất xơ','Fibre']]
 return `<div class="foodWeight"><strong>${pair(food.name)} · ${food.grams} g</strong> <span>${food.kcal} kcal</span></div>
 <dl>${map(nutrients,([key,vi,en])=>`<div><dt>${tr(vi,en)}</dt><dd>${food[key]} g</dd></div>`)}</dl>
 <small>${tr('Giá trị tham khảo cho nguyên liệu tươi theo','Raw ingredient values from')} <a href="https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/nutrition-information-raw-fruits-vegetables-and-fish">FDA</a>. ${tr('Khẩu phần của trẻ và tổng dinh dưỡng của bữa ăn sẽ khác.','School portions and whole-meal totals will differ.')}</small>`
}
function meals(){
 return section('meals',`<div class="mealLayout">
  <div class="foodGuide">${heading('meals')}
   <p>${tr(care[1].lead,'Nutrition specialists plan a new menu each week. Our kitchen prepares meals daily with fresh ingredients from known sources. Families can check the menu and discuss portions that suit their child’s age and needs.')}</p>
   ${map(care[1].blocks,(b,i)=>`<div class="foodStory">${mealArt(i?'porridge':'plate')}
    <div><h3>${tr(b.title,['Balanced portions','Starting solids'][i])}</h3>
     <p>${tr(b.text,['Meals include protein, fibre, fats, carbohydrates and vitamins.','Children starting solids can combine traditional porridge with baby-led weaning.'][i])}</p></div>
   </div>`)}
  </div>
  <div class="menuSheet"><h3>${tr('Thực đơn mẫu trong tuần','A sample week')}</h3>
   ${choices('meal',english?['Mon','Tue','Wed','Thu','Fri']:care[1].menu.cols.slice(1),state.meal)}
   <div id="mealList" aria-live="polite">${mealList()}</div>
   <details class="ingredient" open><summary>${tr('Dinh dưỡng từng nguyên liệu','Ingredient nutrition')}</summary>
    <div id="ingredientFacts" aria-live="polite">${ingredientFacts()}</div>
   </details>
  </div>
 </div>`)
}
function kitchenView(){
 const i=state.campus,photo=kitchenPhotos[i],name=campuses[i][0]
 return `<figure>${photo?`<img src="assets/${photo}" alt="${tr('Bếp ăn tại ','Kitchen at ')+name}" loading="lazy">`:kitchenArt(i)}
  <figcaption>${name}${photo?'':tr(' · Hình minh họa',' · Illustration')}</figcaption></figure>`
}
function kitchen(){
 return section('kitchen',`<div class="split">
  <div>${heading('kitchen')}
   <p>${tr('Từ khâu chọn nguyên liệu đến khi chia phần, đội ngũ bếp chuẩn bị bữa ăn ngay tại trường mỗi ngày. Thực đơn thay đổi theo tuần.','From selecting ingredients to portioning lunch, the kitchen team prepares each day’s meals on site. The menu changes every week.')}</p>
   ${choices('campus',campuses.map(c=>c[0]),state.campus)}
   <p>${tr('Khi tham quan, ba mẹ có thể trao đổi với nhà trường về thực đơn và nhu cầu ăn uống riêng của con.','During a visit, ask the campus team about this week’s dishes and your child’s dietary needs.')}</p>
  </div>
  <div id="kitchenView" aria-live="polite">${kitchenView()}</div>
 </div>`,'tint')
}

function bookPages(){
 return map(bookOrder,(id,i)=>{
  const [title,lead,items]=bookEntry(id)
  return `<article class="spread" data-leaf="${i}"><div>${icon(['vuon','thu-vien','my-thuat','san-choi'][i])}<h3>${title}</h3><p>${lead}</p></div>
  <div>${map(items,([label,text])=>label?fold(label,'<p>'+text+'</p>'):'<p>'+text+'</p>')}</div></article>`
 })
}
function clubs(){
 const [,lead,items]=bookEntry(2)
 return section('clubs',`<div class="split"><div>${icon('am-nhac')}${heading('clubs')}<p>${lead}</p></div>
 <div>${map(items,([label,text])=>fold(label,'<p>'+text+'</p>'))}</div></div>`,'tint')
}
function syllabus(){
 return section('syllabus',`${heading('syllabus')}
 <div id="book" tabindex="0" role="region" aria-label="${pair(titles.syllabus)}">
 <div class="bookNav">${choices('leaf',bookOrder.map(id=>bookEntry(id)[0]),state.leaf)}</div>
 <div class="bookTools">${arrows('turn')}<span id="bookCount" aria-live="polite"></span></div>
 <div class="leaves">${bookPages()}</div>
 </div><a class="more" href="syllabus-${english?"en":"vi"}.html">${tr("Đọc bản đầy đủ","Read the full curriculum")}</a>`)
}
function ageInfo(){
 const age=state.age
 const domains=english?en.domains:courses[4].table.rows
 return `<h3>${tr(stages[age].name,stages[age].en)}</h3><p>${tr(stages[age].line,en.stages[age])}</p>
 <dl class="domains">${map(domains,row=>`<div><dt>${row[0]}</dt><dd>${row[age+1]}</dd></div>`)}</dl>`
}
function journey(){
 const ages=english?en.ages:stages.map(x=>x.age)
 return section('journey',`${heading('journey')}${choices('age',ages,state.age)}
 <div id="ageInfo" aria-live="polite">${ageInfo()}</div>
 ${fold(tr('So sánh các độ tuổi','Compare ages'),table([tr('Lĩnh vực','Development'),...ages],english?en.domains:courses[4].table.rows))}`)
}
function safety(){
 const docs=care[0].blocks.at(-1).docs
 const safetyCopy=[
  ['Physical and emotional safety','Rounded corners, slip-resistant floors, covered sockets and secured furniture help protect children. Common areas have cameras and controlled access. Teachers supervise children and use positive language.'],
  ['First aid training','Teachers and carers receive training in first aid.'],
  ['Child protection','The school’s policy covers staff conduct, safe recruitment and reporting concerns.'],
  ['Infection prevention','Classrooms, toys and common areas are cleaned and disinfected. Staff monitor children’s health at arrival.'],
  ['When a child feels unwell','Teachers record signs of illness and inform the school health team.'],
  ['First aid','The school describes training for teachers, carers and staff in first aid, CPR and basic life support.']
 ]
 const blocks=[...care[0].blocks.slice(0,3),...care[2].blocks]
 return section('safety',`<div class="split"><div>${heading('safety')}${map(blocks,(b,i)=>(i===3?'<div id="health"></div>':'')+fold(tr(b.title,safetyCopy[i][0]),'<p>'+tr(b.text,safetyCopy[i][1])+'</p>'))}</div>
 <div><h3>${tr('Tài liệu cho gia đình','School policy summaries')}</h3>
 ${map(docs,(d,i)=>fold(tr(d.label,en.policies[i][0]),`<p>${tr(d.text,en.policies[i][1])}</p><a href="data:text/plain;charset=utf-8,${encodeURIComponent(d.text)}" download="Columbus-${i+1}-VI.txt">${tr('Tải văn bản','Download original in Vietnamese')}</a>`))}</div></div>`)
}
function facilities(){
 return campusSection()+syllabus()+clubs()+journey()+meals()+kitchen()+safety()+invitation()
}
function table(cols,rows){
 return `<div class="scroll" tabindex="0" role="region" aria-label="${cols[1]}"><table><thead><tr>${map(cols,c=>'<th scope="col">'+c+'</th>')}</tr></thead><tbody>${map(rows,r=>'<tr>'+map(r,(c,i)=>'<td data-heading="'+cols[i]+'">'+c+'</td>')+'</tr>')}</tbody></table></div>`
}
function feeTables(){
 return map(admissions[1].tableGroups,(g,i)=>{
  const [title,cols,labels]=en.fees[i]
  const rows=g.rows.map((r,j)=>[r[0],english?labels[j]:r[1].replace(/\s*\([A-Za-z][A-Za-z ]*\)/g,'').replace(/ \/ .*/,''),...r.slice(2).map(x=>x.replace('one-time payment',tr('đóng một lần','one-time payment')))])
  const label=tr(g.heading||g.subheading,title)
  const body=(!english&&g.subheading&&g.heading?'<p>'+g.subheading+'</p>':'')+table(english?cols:g.cols,rows)
  return i===0?'<h3>'+label+'</h3>'+body:fold(label,body)
 })
}
function registration(){
 const steps=english?en.steps:admissions[3].blocks[0].steps.map(x=>[x.lead,x.rest.replace(/^ — /,'')])
 return section('registration',`<div class="split"><div>${pageHeading('registration','✏️')}<p>${tr(admissions[3].blocks[1].text,'Children from 6 months to 6 years can join throughout the year when a class has space.')}</p>
 ${requestLink(1,tr('Đăng ký học thử','Request a trial day'))}${fold(tr('Quy chế tuyển sinh','Admissions conditions'),'<ul>'+map(admissions[3].blocks[1].steps,(x,i)=>'<li>'+tr(x.rest,conditions[i])+'</li>')+'</ul>')}</div>
 <div class="stepWindow"><ol class="steps">${map(steps,([label,body])=>`<li><h3>${label}</h3><p>${body}</p></li>`)}</ol></div></div>`,'tint')+
 section('fees',`${heading('fees')}<p>2026 – 2027 · VND</p><p>${tr(admissions[1].lead,'Tuition is shown by module and for the year. Check the additional charges and discount conditions with your campus.')}</p>${feeTables()}${requestLink(2)}`)+
 section('offers',`${heading('offers')}<p>${tr(admissions[0].lead,'For families completing enrolment during the 2026–2027 intake. Confirm eligibility with your campus.')}</p>
 ${map(admissions[0].blocks,(b,i)=>fold(tr(b.title,en.offers[i][0]),'<p>'+tr(b.text,en.offers[i][1])+'</p>'))}${link('parents',pair(titles.parents))}`,'tint')+invitation()
}
