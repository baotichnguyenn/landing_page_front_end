import './print.mjs'
import { mkdirSync, readdirSync, copyFileSync } from 'node:fs'
mkdirSync('dist/assets',{recursive:true})
for(const name of ['index.html','syllabus-vi.html','syllabus-en.html','school.js','content.js','english.js','components.js','dining-art.js','footer-controls.js','booking.js','scene.js','timetable.js','app.js',
 'selection.js','selection.css','navigation.css','selectors.css','campus-controls.css','form-motion.css',
 'story.js','story.css','album.js','album.css','clubs.js','galleries.js','reveals.js','clubs.css','galleries.css','reveals.css',
 'style.css','scene.css','flow.css']){
  copyFileSync(name,'dist/'+name)
}
const used=/^(OFL-|(?:team|album|kitchen|home|gallery|club)-[a-z0-9-]+\.(?:svg|webp|jpe?g|png)$|partner-|cert-(cambridge|wasc)-t|be[.-]|lora[.-]|care\.|crest\.|logo\.|columbus-|lop-hoc\.|the-chat|nha-an|le-tan|mat-troi|san-choi|vuon|my-thuat|am-nhac|thu-vien|hero-(banner3|kids-run|co-so|chuong-trinh|classroom|suc-khoe|gioi-thieu|tuyen-sinh|tin-tuc|lien-he)\.)/
for(const name of readdirSync('assets').filter(n=>used.test(n))){
  copyFileSync('assets/'+name,'dist/assets/'+name)
}
