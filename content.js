// Trusted school catalogue and stable section IDs. Each pair is [vi, en].
const [about, courses, admissions, sites, care, press] = school.PAGES.map(p => p.tabs)
const { campuses, email, JOURNEY: stages } = school
const staff = about[4].blocks
// The safety policy covers all staff. Individual credentials override this list.
const staffCertifications=[
 ['Sơ cấp cứu','First aid'],
 ['An toàn cho trẻ','Child safety'],
 ['CPR','CPR'],
 ['Hỗ trợ sự sống cơ bản','Basic life support']
]
// Demo allocations in the school catalogue use the same order as campuses.
function teachersForCampus(index){
 return staff.filter(person=>person.campusId===index)
}
const partners = about[3].blocks
const credentials = about[2].blocks
// These describe the organisations. Only the two supplied credentials describe accreditation.
const partnerDescriptions={
 'Fahasa':['Sách và đồ dùng học tập','Books and school supplies'],
 'Wellspring International Bilingual School':['Hệ thống trường song ngữ quốc tế','International bilingual schools'],
 'True North School':['Giáo dục nhân cách và công dân toàn cầu','Character education and global citizenship'],
 'Fairmont Schools':['Hệ thống trường tư thục tại California','Private schools in California'],
 'Cambridge Assessment International Education':['Chương trình học và đánh giá quốc tế','International curricula and assessment'],
 'McGraw Hill':['Sách giáo khoa và học liệu số','Textbooks and digital learning resources']
}
const organisations=[
 ...credentials.map((c,i)=>({
  title:c.title,logo:c.logo.replace('.png','-t.png'),
  caption:[c.text,['Cambridge Early Years Centre — Cambridge preschool programme certification.','International education quality accreditation.'][i]]
 })),
 ...partners.map(p=>({...p,caption:partnerDescriptions[p.title]}))
]
const posts = press[0].posts
const classes = courses[5].schedule.classes
const year = admissions[2].calendar
const navigationPhotos={
 home:'hero-kids-run.webp',
 'co-so':'hero-classroom.webp',
 'tuyen-sinh':'hero-tuyen-sinh.webp',
 'ho-tro':'hero-suc-khoe.webp'
}
const catalogue = [
 ['home','Trang chủ','Home',['trust','why','about','day','team','news','gallery']],
 ['co-so','Cơ sở vật chất và chương trình học','Facilities and syllabus',['campuses','syllabus','clubs','journey','meals','kitchen','safety']],
 ['tuyen-sinh','Đăng ký và học phí','Registration and fees',['registration','fees','offers']],
 ['ho-tro','Hỗ trợ','Support',['calendar','request','parents']]
]
// Footer links reuse the route IDs and translations below.
const footerGroups=[
 ['explore',['Khám phá','Explore'],['about','day','syllabus','team','news']],
 ['admissions',['Tuyển sinh','Admissions'],['registration','fees','offers','request','calendar']]
]
const titles={
 trust:['Chứng nhận và đối tác giáo dục','Accreditation and educational partnerships'],
 why:['Vì sao chọn Columbus?','Why choose Columbus?'],
 day:['Một ngày ở Columbus','A day at Columbus'],
 team:['Thầy cô của con','Meet the teaching team'],
 news:['Bảng tin và sự kiện','News and events'],
 about:['Về Columbus School','About Columbus School'],
 gallery:['Khoảnh khắc ở trường','School photo album'],
 campuses:['Không gian khám phá','Explore our campuses'],
 kitchen:['Bếp ăn tại trường','Kitchen facilities'],
 meals:['Bữa ăn và an toàn thực phẩm','Meals and food safety'],
 clubs:['Câu lạc bộ năng khiếu','Clubs'],
 syllabus:['Chương trình học','Inside the curriculum'],
 journey:['Con học gì ở mỗi độ tuổi?','How learning changes with age'],
 safety:['An toàn và sức khỏe','Safety and health'],
 registration:['Hành trình nhập học','How to enrol'],
 fees:['Học phí và các khoản phí','Tuition and fees'],
 offers:['Ưu đãi tuyển sinh','Admissions offers'],
 calendar:['Lịch năm học','School calendar'],
 request:['Đăng ký học thử và tư vấn','Trial days and enquiries'],
 parents:['Thông tin cho ba mẹ','Parent resources'],
 'get-in-touch':['Liên hệ Columbus','Get in touch']
}
const reasons=[
 ['Ươm mầm công dân toàn cầu','Growing up with two languages','Con nghe và nói tiếng Anh qua bài hát, trò chơi và những câu chuyện trong lớp.','Children hear and use English in songs, games and classroom stories.'],
 ['Chơi hứng khởi, học chủ động','Exploring through play','Khi đong nước hay nặn đất, con thử một ý tưởng, quan sát kết quả rồi tự tìm cách khác.','As children pour water or shape clay, they test an idea, watch what happens and try another way.'],
 ['Lớn lên theo nhịp riêng','Growing at their own pace','Thầy cô quan sát cách con chơi và giao tiếp để điều chỉnh hoạt động cho từng bạn.','Teachers watch how each child plays and communicates, then adapt activities to suit them.'],
 ['Lớn lên giữa thiên nhiên','Learning outdoors','Từ gieo hạt đến tưới cây, con học cách chờ đợi và chăm sóc một mầm xanh.','Planting seeds and watering them gives children a daily reason to practise patience and care.']
]
// Homepage story. The photo keys use the school's dayPhotos library.
const reasonPhotos=['tuyen-sinh','chuong-trinh','classroom','tin-tuc']
const schoolStory=[
 ['Hành trình của Columbus bắt đầu với một ngôi sao dẫn đường. Ở trường, hành trình của mỗi bạn nhỏ bắt đầu từ những điều con tò mò.','A star guided Columbus across the sea. At school, each child’s journey begins with something they’re curious about.'],
 ['Lấy cảm hứng từ Reggio Emilia, thầy cô để con đặt câu hỏi, thử ý tưởng và kể lại điều mình khám phá qua trò chơi, nghệ thuật và những câu chuyện cùng bạn.','Inspired by Reggio Emilia, our teachers give children time to ask questions, test ideas and share discoveries through play, art and conversation.'],
 ['Trên nền tảng Cambridge Early Years, mỗi con có một lộ trình riêng để lớn lên tự tin, tử tế và có trách nhiệm.','With Cambridge Early Years as a foundation, each child follows a personal path towards confidence, kindness and responsibility.']
]
const missionOutcome=['Cùng gia đình, chúng tôi giúp con tự tin suy nghĩ, thích nghi và tìm niềm vui trên hành trình lớn lên.','Together, we help each child grow in confidence, think independently and adapt to change.']
const missionSteps=[
 ['Hiểu thế mạnh của con','Recognise strengths'],
 ['Cùng gia đình lập kế hoạch','Plan with families'],
 ['Nuôi dưỡng tính tự lập','Nurture independence']
]
const valueSymbols=[
 ['star','Ngôi sao dẫn lối','A guiding star','Lộ trình riêng','A personal path'],
 ['book','Tri thức vượt sóng lớn','Knowledge to cross the waves','Cambridge Early Years','Cambridge Early Years'],
 ['crown','Vương miện nhân cách','A crown of character','Tử tế và trách nhiệm','Kindness and responsibility'],
 ['home','Ngôi nhà thứ hai','A second home','Yêu thương và gắn kết','Care and belonging']
]
const choiceLabels={
 room:['Lớp học','Class'],campus:['Cơ sở','Campus'],meal:['Ngày trong tuần','Weekday'],
 leaf:['Chương trình học','Curriculum'],age:['Độ tuổi','Age group']
}
const zones=[
 ['Lớp học','Classrooms','Góc chơi theo chủ đề để con tự chọn và hoàn thành việc của mình.','Children choose an activity in a themed play area and see it through.','lop-hoc'],
 ['Thư viện','Library','Góc đọc sách song ngữ và những giờ kể chuyện.','Stories and shared reading in the bilingual book corner.','thu-vien'],
 ['Sân chơi','Playground','Con leo trèo, chạy nhảy cùng bạn ở khu vui chơi ngoài trời.','Children climb, run and jump together outside.','san-choi'],
 ['Mỹ thuật','Art studio','Màu, đất nặn và vật liệu tự nhiên giúp con kể chuyện bằng đôi tay.','Children tell stories in paint, clay and natural materials.','my-thuat'],
 ['Âm nhạc','Music room','Con hát, gõ nhịp và chuyển động theo nhạc.','Singing, tapping a beat and moving to music.','am-nhac'],
 ['Vườn','Garden','Gieo hạt, tưới cây và quan sát mầm xanh mỗi ngày.','Children plant seeds, water them and watch the first shoots appear.','vuon'],
 ['Nhà ăn','Dining room','Con tập tự xúc, mời bạn và dọn phần của mình.','Children practise feeding themselves and clearing their place.','nha-an'],
 ['Thể chất','Gym and pool','Vận động cùng bạn trong phòng thể dục và phòng bơi.','Movement and teamwork in the gym and swimming pool.','the-chat']
]
const album = [
 ['kids-run','Các con chạy trên sân cỏ','Children running on the grass'],
 ['classroom','Thầy cô và các con trong lớp học','A classroom activity with a teacher'],
 ['co-so','Hoạt động ánh sáng trong lớp','Exploring light in the classroom'],
 ['chuong-trinh','Khám phá màu sắc trên bàn ánh sáng','Discovering colours on a light table'],
 ['suc-khoe','Chăm sóc trẻ tại trường','Care at school'],
 ['gioi-thieu','Cuộc sống ở Columbus','Life at Columbus']
]
const purposes=[['Tham quan trường','Visit the school'],['Học thử','Trial day'],['Nhận biểu phí','Request a fee schedule'],['Tư vấn chung','General enquiry']]
const legacy={
 'gioi-thieu':['about','values','trust','trust','team'],
 'chuong-trinh':['syllabus','syllabus','clubs','syllabus','journey','day','syllabus'],
 'tuyen-sinh':['offers','fees','calendar','registration','parents'],
 'co-so':['campuses','campuses'],
 'suc-khoe':['safety','meals','health'],
 'tin-tuc':['news','gallery'],
 'lien-he':['get-in-touch','get-in-touch','get-in-touch'],
 contact:['get-in-touch'],
 jobs:['get-in-touch']
}
const zaloUrl=''


// Scene → photo, icon. Several activities can share an asset.
const dayScenes={
 arrival:['banner3','le-tan'], breakfast:['kids-run','mat-troi'],
 circle:['classroom','lop-hoc'], outside:['lien-he','san-choi'],
 art:['tin-tuc','my-thuat'], lunch:['suc-khoe','nha-an'],
 care:['care','le-tan'], quiet:['co-so','mat-troi'],
 movement:['kids-run','the-chat'], snack:['suc-khoe','nha-an'],
 language:['classroom','thu-vien'], collection:['banner3','le-tan'],
 clubs:['tin-tuc','vuon'], discover:['co-so','lop-hoc'],
 science:['chuong-trinh','lop-hoc'], music:['tuyen-sinh','am-nhac'],
 show:['tuyen-sinh','lop-hoc'], classroom:['classroom','thu-vien']
}
const dayPhotos={
 banner3:['Các bạn nhỏ trên sân trường','Children together in the schoolyard'],
 'kids-run':album[0].slice(1), classroom:album[1].slice(1),
 'co-so':album[2].slice(1), 'chuong-trinh':album[3].slice(1),
 'lien-he':['Các con vui chơi trên sân cỏ','Children playing on the lawn'],
 'tin-tuc':['Các con cùng trưng bày tranh','Children showing their artwork'],
 'suc-khoe':['Các con trong lớp học nấu ăn','Children in a cooking activity'],
 'tuyen-sinh':['Các con giới thiệu mô hình vũ trụ','Children presenting their space projects'],
 care:['Minh hoạ khu chăm sóc tại trường','Illustration of the school care facilities']
}
function activityScene(task){return dayScenes[activities[task]?.[2]]||dayScenes.circle}


// Source label → Vietnamese, English, scene key.
const activities = {
 "Đón trẻ / Arrival time": ["Đón trẻ","Arrival","arrival"],
 "Thể dục buổi sáng và ăn sáng / Morning Exercise and Breakfast": ["Thể dục buổi sáng và ăn sáng","Morning exercise and breakfast","breakfast"],
 "Trò chuyện đầu ngày & Hoạt động kết nối / Circle Time, Networking": ["Trò chuyện đầu ngày và kết nối","Circle time and connection","circle"],
 "Hoạt động ngoại khoá ngoài trời / Reggio-based Activities": ["Hoạt động ngoài trời theo Reggio Emilia","Outdoor Reggio activities","outside"],
 "Nghệ thuật / Art · HĐ Nhận biết · Thơ Truyện": ["Nghệ thuật, nhận biết, thơ và truyện","Art, recognition games, poetry and stories","art"],
 "Ăn trưa / Lunch": ["Ăn trưa","Lunch","lunch"],
 "Vệ sinh cá nhân, giờ hoạt động cá nhân / Hygiene & Personal Time": ["Vệ sinh và hoạt động cá nhân","Hygiene and personal time","care"],
 "Nghỉ trưa & Ăn sữa bữa chiều / Nap time & Milk time": ["Nghỉ trưa và uống sữa","Nap and milk","quiet"],
 "Giờ vận động nhẹ / Refresh": ["Vận động nhẹ","Gentle movement","movement"],
 "Ăn chiều / Afternoon meal": ["Ăn chiều","Afternoon meal","snack"],
 "Ôn tập kiến thức Tiếng Anh / English Class Review": ["Ôn tập tiếng Anh","English review","language"],
 "Ăn nhẹ bữa chiều & Hoạt động cá nhân hóa & Trả trẻ / Afternoon Snack & RIE": ["Ăn nhẹ, hoạt động cá nhân và trả trẻ","Snack, individual activities and collection","collection"],
 "Nghệ thuật / Art · HĐ Nhận biết · Thơ Truyện · P.E": ["Nghệ thuật, nhận biết, thơ, truyện và thể chất","Art, recognition games, poetry, stories and PE","art"],
 "Trò chuyện đầu ngày & Hoạt động kết nối / Circle Time & Networking": ["Trò chuyện đầu ngày và kết nối","Circle time and connection","circle"],
 "Hoạt động ngoại khóa ngoài trời / Reggio-based Activities": ["Hoạt động ngoài trời theo Reggio Emilia","Outdoor Reggio activities","outside"],
 "Nghệ thuật / Art · Thể chất / PE · HĐ Nhận biết · Ngôn ngữ văn học · Khám phá": ["Nghệ thuật, thể chất, nhận biết, ngôn ngữ và khám phá","Art, PE, recognition, language, literature and discovery","art"],
 "Vệ sinh cá nhân & giờ hoạt động cá nhân / Hygiene & Personal Time": ["Vệ sinh và hoạt động cá nhân","Hygiene and personal time","care"],
 "Nghỉ trưa / Nap time": ["Nghỉ trưa","Nap","quiet"],
 "Ăn chiều / Afternoon Snack": ["Ăn chiều","Afternoon snack","snack"],
 "Câu lạc bộ ngoài giờ & hoạt động cá nhân hoá / Afterschool Clubs & RIE": ["Câu lạc bộ ngoài giờ và hoạt động cá nhân","After-school clubs and individual activities","clubs"],
 "Reggio-based Activities / Hoạt động ngoại khoá ngoài trời · MUSIC": ["Hoạt động ngoài trời và âm nhạc","Outdoor Reggio activities and music","outside"],
 "KHÁM PHÁ · LQCC · S.E.L · Thể chất / P.E": ["Khám phá, làm quen chữ cái, cảm xúc xã hội và thể chất","Discovery, letters, social and emotional learning and PE","discover"],
 "NGHỆ THUẬT / ART · G.C.E": ["Nghệ thuật và giáo dục công dân toàn cầu","Art and global citizenship","art"],
 "TOÁN / MATHS · STEAM · VĂN HỌC · S.E.L": ["Toán, STEAM, văn học và cảm xúc xã hội","Maths, STEAM, literature and social and emotional learning","science"],
 "Ăn bữa chiều / Afternoon Snack · Cambridge Maths · English Interaction · Learning Center": ["Ăn chiều, toán Cambridge, giao tiếp tiếng Anh và góc học tập","Snack, Cambridge Maths, English and learning centres","language"],
 "Reggio-based Activities / Hoạt động ngoại khoá ngoài trời": ["Hoạt động ngoài trời theo Reggio Emilia","Outdoor Reggio activities","outside"],
 "Ăn bữa chiều / Afternoon Snack · STEAM · S.E.L · G.C.E": ["Ăn chiều, STEAM, cảm xúc xã hội và công dân toàn cầu","Snack, STEAM, social and emotional learning and global citizenship","art"],
 "Toán / Maths · Thể chất / PE · Tiếng Việt · Nghệ thuật / Art": ["Toán, thể chất, tiếng Việt và nghệ thuật","Maths, PE, Vietnamese and art","discover"],
 "Câu lạc bộ ngoài giờ & hoạt động cá nhân hóa / Afterschool Clubs & RIE": ["Câu lạc bộ ngoài giờ và hoạt động cá nhân","After-school clubs and individual activities","clubs"],
 "Reggio-based Activities / Hoạt động ngoại khoá ngoài trời · Thể chất / P.E": ["Hoạt động ngoài trời và thể chất","Outdoor Reggio activities and PE","outside"],
 "Ăn bữa chiều / Afternoon Snack": ["Ăn chiều","Afternoon snack","snack"],
 "Kể chuyện sáng tạo / Văn học · English Interaction": ["Kể chuyện sáng tạo, văn học và giao tiếp tiếng Anh","Creative storytelling, literature and English interaction","language"],
 "Tráo thẻ, chào cá nhân, vận động, bài hát, bài thơ tuần": ["Tráo thẻ, chào cá nhân, vận động, bài hát, bài thơ tuần","Flashcards, greetings, movement, songs and poetry","music"],
 "English moments": ["Khoảnh khắc tiếng Anh","English moments","circle"],
 "Music": ["Âm nhạc","Music","show"],
 "English Playtime": ["Vui chơi cùng tiếng Anh","English Playtime","classroom"],
 "G.C.E · SEL · STEAM": ["Công dân toàn cầu, cảm xúc xã hội và STEAM","G.C.E · SEL · STEAM","science"],
 "MUSIC · SEL": ["Âm nhạc và cảm xúc xã hội","MUSIC · SEL","show"],
 "English Interaction · Learning Center": ["Giao tiếp tiếng Anh và góc học tập","English Interaction · Learning Center","show"],
 "Cambridge English Communication & Language · PHONICS": ["Giao tiếp tiếng Anh và ngữ âm Cambridge","Cambridge English Communication & Language · PHONICS","circle"],
 "Cambridge Maths · Cambridge Science": ["Toán và khoa học Cambridge","Cambridge Maths · Cambridge Science","discover"],
 "Cambridge English Communication & Language · Phonics": ["Giao tiếp tiếng Anh và ngữ âm Cambridge","Cambridge English Communication & Language · Phonics","classroom"],
 "Cambridge Maths Mathematics · Cambridge Science Let's Explore": ["Toán và khám phá khoa học Cambridge","Cambridge Maths Mathematics · Cambridge Science Let's Explore","science"],
 "English Interaction · Learning centers · Show & Tell": ["Góc học tập, giao tiếp tiếng Anh và thuyết trình","English Interaction · Learning centers · Show & Tell","show"],
 "Learning centers · Music · S.E.L · English Interaction": ["Góc học tập, âm nhạc, cảm xúc xã hội và giao tiếp tiếng Anh","Learning centers · Music · S.E.L · English Interaction","music"],
 "Cambridge English Communication & Language": ["Giao tiếp và ngôn ngữ Cambridge","Cambridge English Communication & Language","circle"],
 "Cambridge Early Years SCIENCE · Cambridge Early Years MATHEMATICS": ["Khoa học và toán Cambridge","Cambridge Early Years SCIENCE · Cambridge Early Years MATHEMATICS","science"],
 "Cambridge Early Years Speaking and Listening": ["Nghe và nói Cambridge","Cambridge Early Years Speaking and Listening","circle"],
 "S.E.L · MUSIC · STEAM · G.C.E": ["Cảm xúc xã hội, âm nhạc, STEAM và công dân toàn cầu","S.E.L · MUSIC · STEAM · G.C.E","art"]
}
function activityName(name){return activities[name]?pair(activities[name]):name}
const printOrder=[0,1,2,3,6]
const bookOrder=printOrder.filter(id=>id!==2)
function bookEntry(page){
 const index=printOrder.indexOf(page)
 if(english)return en.books[index]
 const t=courses[page]
 if(!t.sideText)return [t.label,t.lead,t.blocks.map(b=>[b.title,b.text])]
 const parts=t.sideText.split('\n\n').slice(1)
 return [t.label,t.lead,parts.flatMap(part=>part.split(/\n- /)).map(p=>{
   const clean=p.replace(/^- /,'')
   const separator=clean.indexOf(': ')
   return separator>0&&separator<70?[clean.slice(0,separator),clean.slice(separator+2)]:['',clean]
 })]
}

// FDA raw produce reference weights, independent of the school's serving sizes.
// https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/nutrition-information-raw-fruits-vegetables-and-fish
const menuHighlights=[
 {name:['Bắp cải xanh','Green cabbage'],grams:84,kcal:25,carbs:5,protein:1,fat:0,fibre:2,art:['noodles','chicken','pasta','milk']},
 {name:['Đậu cô ve','Green beans'],grams:83,kcal:20,carbs:5,protein:1,fat:0,fibre:3,art:['fishSoup','stew','bun','yoghurt']},
 {name:['Chuối','Banana'],grams:126,kcal:110,carbs:30,protein:1,fat:0,fibre:3,art:['soup','burger','rice','milk']},
 {name:['Súp lơ trắng','Cauliflower'],grams:99,kcal:25,carbs:5,protein:2,fat:0,fibre:2,art:['noodles','stew','melon','juice']},
 {name:['Táo','Apple'],grams:242,kcal:130,carbs:34,protein:1,fat:0,fibre:5,art:['soup','fish','donut','yoghurt']}
]
const kitchenPhotos=[null,null] // Sun Ancora, D’Capitale. Use filenames from assets/.

// Filename and Vietnamese / English descriptions for the two homepage prints.
const homePhotos=[
 ["hero-kids-run.webp","Các con chạy trên sân cỏ","Children running on the grass"],
 ["hero-classroom.webp","Hoạt động trong lớp học","Classroom activity"]
]
