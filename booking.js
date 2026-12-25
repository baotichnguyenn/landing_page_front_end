// The calendar publishes school dates, not live reservation inventory.
const months=year.months
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date())
const monthKey=m=>m.year+'-'+String(m.month).padStart(2,'0')
const dateKey=(m,d)=>monthKey(m)+'-'+String(d).padStart(2,'0')
const initialMonth=Math.max(0,months.findIndex(m=>monthKey(m)===today().slice(0,7)))
const prettyDate=key=>new Intl.DateTimeFormat(english?'en-GB':'vi-VN',{dateStyle:'long'}).format(new Date(key+'T12:00:00'))
const marks={holiday:['Nghỉ lễ trường','School holiday'],public:['Nghỉ lễ quốc gia','Public holiday'],trip:['Dã ngoại','Field trip'],event:['Sự kiện, hội thảo','Event or workshop']}
function allowed(key){
 const m=months.find(x=>monthKey(x)===key.slice(0,7))
 const day=Number(key.slice(8))
 return !!m&&key>=today()&&day>0&&day<=new Date(m.year,m.month,0).getDate()&&!['public','holiday'].includes(m.marks[day])
}
function monthTitle(m){
 return new Intl.DateTimeFormat(english?'en-GB':'vi-VN',{month:'long',year:'numeric'}).format(new Date(m.year,m.month-1,1))
}
function monthView(){
 const m=months[state.month],offset=(new Date(m.year,m.month-1,1).getDay()+6)%7
 const days=new Date(m.year,m.month,0).getDate()
 const weekday=english?['Mo','Tu','We','Th','Fr','Sa','Su']:['T2','T3','T4','T5','T6','T7','CN']
 return `<div class="between"><button class="circle" data-month="-1" aria-label="${tr('Tháng trước','Previous month')}" ${state.month===0?'disabled':''}>←</button>
 <h3 aria-live="polite">${monthTitle(m)}</h3>
 <button class="circle" data-month="1" aria-label="${tr('Tháng sau','Next month')}" ${state.month===months.length-1?'disabled':''}>→</button></div>
 <div class="calendarGrid">${map(weekday,d=>'<b>'+d+'</b>')}${'<span></span>'.repeat(offset)}
 ${map(Array.from({length:days},(_,i)=>i+1),d=>{
  const key=dateKey(m,d),mark=m.marks[d]
  return `<button data-date="${key}" class="${mark||''}" aria-pressed="${state.date===key}" aria-label="${prettyDate(key)}${mark?', '+pair(marks[mark]):''}" ${allowed(key)?'':'disabled'}>${d}</button>`
 })}</div>`
}
function eventList(){
 return map(year.events,(term,i)=>fold(english?'Term '+(i+1)+' · '+term.term.split(': ')[1]:term.term,
 '<dl class="events">'+map(term.items,([date,label],j)=>{
  const when=english?date.replace('Tuần 2 tháng 6','Week 2 of June').replace(/Tháng (\d+)/,(_,m)=>new Date(2026,+m-1,1).toLocaleString('en-GB',{month:'long'})):date
  return '<div><dt>'+when+'</dt><dd>'+tr(label,en.events[i][j])+'</dd></div>'
 })+'</dl>',i===Math.floor(initialMonth/3)))
}
function calendar(){
 return section('calendar',`<div class="split"><div>${heading('calendar')}<p>2026 – 2027</p>
 <p>${tr('Chọn ngày mong muốn. Ngày đã qua và ngày nghỉ của trường không thể chọn. Nhà trường sẽ kiểm tra lịch trước khi xác nhận.','Choose a preferred date. Past dates and published holidays are unavailable. The school checks availability before confirming.')}</p>
 <div class="planner"><div id="month">${monthView()}</div>
 <div class="legend">${map(Object.keys(marks),key=>'<span class="'+key+'">'+pair(marks[key])+'</span>')}</div></div>
 <p id="picked" aria-live="polite">${dateLabel()}</p>${link('request',tr('Điền thông tin','Continue to form'),'primary')}</div>
 <div>${icon('mat-troi')}<h3>${tr('Sự kiện trong năm','Events this year')}</h3>${eventList()}<p>${tr(year.note,'Monthly birthdays are celebrated in the second week. Dates may change.')}</p></div></div>`,'tint')
}
function dateLabel(){
 return state.date?tr('Ngày mong muốn · ','Requested date · ')+prettyDate(state.date):tr('Chưa chọn ngày','No date selected')
}
function booking(){
 return section('request',`<div class="split"><div>${heading('request')}
 <p>${tr('Ba mẹ chọn nhu cầu và cơ sở. Biểu mẫu sẽ mở thư nháp để ba mẹ kiểm tra và gửi. Lịch chỉ có hiệu lực khi trường xác nhận.','Choose a campus and a request type. This form opens a draft for you to review and send. Your visit is booked only when the school confirms it.')}</p>
 <a href="mailto:${email}">${email}</a></div>
 <form id="enquiry" novalidate>
 <label>${tr('Ba mẹ cần','Request')}<select name="purpose">${map(purposes,(x,i)=>'<option value="'+i+'" '+(state.purpose===i?'selected':'')+'>'+pair(x)+'</option>')}</select></label>
 <label>${tr('Cơ sở quan tâm','Campus')}<select name="campus">${map(campuses,([name],i)=>'<option value="'+i+'" '+(state.campus===i?'selected':'')+'>'+name+'</option>')}</select></label>
 <div class="full"><a id="chosen" href="#calendar">${dateLabel()} · ${tr('Chọn ngày','Choose date')}</a><button type="button" id="clearDate" ${state.date?'':'hidden'}>${tr('Xóa','Clear')}</button></div>
 <label>${tr('Họ tên ba mẹ','Parent’s name')} *<input name="parent" autocomplete="name" required maxlength="90"></label>
 <label>${tr('Số điện thoại','Phone number')} *<input name="phone" type="tel" autocomplete="tel" required maxlength="24"></label>
 <label>${tr('Tên của con','Child’s name')}<input name="child" maxlength="90"></label>
 <label>${tr('Ngày sinh của con','Child’s birth date')}<input type="date" name="birth" max="${today()}"></label>
 <label class="full">${tr('Thời gian thuận tiện','Preferred time')}<input name="time" maxlength="70"></label>
 <label class="full">${tr('Ba mẹ muốn nhà trường biết thêm','Anything else we should know?')}<textarea name="note" rows="3" maxlength="300"></textarea></label>
 <small class="full">${tr('* Bắt buộc. Vui lòng chọn ngày cho buổi học thử.','* Required. Please select a date for a trial day.')}</small>
 <div class="full" role="alert" id="feedback"></div>
 <button class="primary full">${tr('Soạn email gửi trường','Prepare email')}</button>
 </form></div>`)
}
function syncSelection(){
 if(!$('#enquiry'))return
 $('#picked').textContent=dateLabel()
 $('#chosen').textContent=dateLabel()+' · '+tr('Chọn ngày','Choose date')
 $('#clearDate').hidden=!state.date
 $('#feedback').textContent=''
}
function selectDate(key){
 if(key&&!allowed(key))return
 clearError()
 state.date=key
 $('#month').innerHTML=monthView()
 syncSelection()
 if(key)document.querySelector('[data-date="'+key+'"]').focus({preventScroll:true})
 else $('#chosen').focus()
}
function openDraft(uri){location.href=uri}
function submitRequest(form){
 const v=Object.fromEntries(new FormData(form))
 const fields=form.elements
 const message=$('#feedback')
 const error=(el,text)=>{
  message.textContent=text
  el.setAttribute('aria-invalid','true')
  el.setAttribute('aria-describedby','feedback')
  el.focus()
 }
 clearError()
 if((+v.purpose===1||state.date)&&!allowed(state.date))return error($('#chosen'),tr('Vui lòng chọn ngày học thử trên lịch.','Choose a trial date on the calendar.'))
 if(!v.parent.trim())return error(fields.parent,tr('Vui lòng nhập tên ba mẹ.','Enter a parent’s name.'))
 if(!/^\+?\d{9,15}$/.test(v.phone.replace(/[ .()-]/g,'')))return error(fields.phone,tr('Vui lòng nhập số điện thoại có 9 đến 15 chữ số.','Enter a phone number with 9 to 15 digits.'))
 if(!fields.birth.validity.valid||v.birth>today())return error(fields.birth,tr('Kiểm tra ngày sinh của con.','Check the date of birth.'))
 const body=[campuses[v.campus][0],pair(purposes[v.purpose]),state.date?prettyDate(state.date):'',v.time,
 tr('Ba mẹ','Parent')+' · '+v.parent,v.phone,v.child?tr('Tên con','Child')+' · '+v.child:'',v.birth,v.note].filter(Boolean).join('\n')
 const uri='mailto:'+email+'?subject='+encodeURIComponent(pair(purposes[v.purpose]))+'&body='+encodeURIComponent(body)
 message.textContent=tr('Hãy gửi thư trong ứng dụng email. Nếu ứng dụng không mở, vui lòng liên hệ ','Send the draft in your email app. If it does not open, please contact ')+email
 try{openDraft(uri)}catch{message.textContent=tr('Không mở được email. Vui lòng liên hệ ','Unable to open your email app. Contact ')+email}
}
function clearError(){
 $('#enquiry')?.querySelectorAll('[aria-invalid]').forEach(el=>{
   el.removeAttribute('aria-invalid')
   el.removeAttribute('aria-describedby')
 })
 if($('#feedback'))$('#feedback').textContent=''
}
function parentInfo(){
 return section('parents',`${heading('parents')}
 ${fold(tr('Sổ tay phụ huynh','Parent handbook'),'<p>'+tr(admissions[4].blocks[0].text,'The handbook covers daily routines, arrival and collection, what to bring, uniforms, outings, teacher updates, absence, late collection, authorised adults, illness, medication, food allergies and support for emotional or social difficulties.')+'</p>')}
 ${map(english?en.faq:school.FAQ,([q,a])=>fold(q,'<p>'+a+'</p>'))}${link('safety',pair(titles.safety))}`,'tint')
}
function support(){
 const jobs=contacts[1].jobs
 return pageCover(3,'lien-he',link('calendar',tr('Chọn ngày học thử','Choose a trial date'),'primary')+link('contact',tr('Liên hệ','Contact')))+calendar()+booking()+parentInfo()+
 section('contact',`${heading('contact')}<p>${tr('Liên hệ hợp tác hoặc phản ánh với nhà trường qua','For partnerships or concerns, contact')} <a href="mailto:${email}">${email}</a></p>
 <div class="split"><div>${contact(0)}</div><div>${contact(1)}</div></div>${link('safety',tr('Quy trình tiếp nhận phản ánh','Parent feedback policy'))}`)+
 section('jobs',`${heading('jobs')}${map(jobs,(j,i)=>{
  const k=Math.floor(i/2)
  const role=tr(j.title,['Preschool teacher','English teacher','Administrator'][k])
  const jd=tr(j.jd,['Lead play-based learning with Cambridge Early Years and Reggio Emilia, observe development and work with families. A preschool education diploma or degree is required. Conversational English is preferred. Training and progression are offered.','Teach Cambridge English and coordinate with Vietnamese colleagues. A degree and preschool experience are required. TESOL or CELTA is an advantage. Training and holiday bonuses are offered.','Support reception, parent communication and school administration. A diploma or degree, communication and office software skills are required. Administrative experience is preferred. Salary is negotiable.'][k])
  return fold(role+' · '+j.campus,`<p>${tr('Số lượng','Positions')} · ${j.count}<br>${tr('Hạn tuyển dụng','Deadline')} · ${j.deadline}</p><p>${jd}</p>`)
 })}`,'tint')
}
