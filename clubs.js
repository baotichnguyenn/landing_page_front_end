// Artwork follows the order of bookEntry(2) before shuffling.
// Replace any filename with a school-approved club-*.webp when available.
const clubImages=[
 'club-play.svg','club-piano.svg','club-golf.svg',
 'club-martial-arts.svg','club-dance.svg','club-football.svg',
 'club-reading.svg','club-drawing.svg','club-chinese.svg'
]

// Pick the arrangement once so language switches preserve each open club.
function shuffleClubs(values){
 const shuffled=[...values]
 for(let i=shuffled.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]
 }
 return shuffled
}
const clubOrder=shuffleClubs(clubImages.map((_,i)=>i))
const clubSpans=shuffleClubs([3,4,5])
function clubs(){
 const [,lead,items]=bookEntry(2)
 const order=clubOrder.filter(i=>i<items.length)
 for(let i=clubImages.length;i<items.length;i++)order.push(i)
 return section('clubs',`<div class="clubIntro">${heading('clubs')}<p>${lead}</p></div>
 <div class="clubGrid">${map(order,(id,position)=>{
  const [label,text]=items[id]
  const file=clubImages[id]||'lop-hoc.png'
  const span=clubSpans[(position+Math.floor(position/3))%3]
  return `<details class="clubTile" style="--club-span:${span}">
   <summary><img class="clubSketch" src="assets/${file}" width="220" height="148" loading="lazy" alt="">
    <span>${label}</span></summary>
   <p>${text}</p>
  </details>`
 })}</div>`,'tint')
}
