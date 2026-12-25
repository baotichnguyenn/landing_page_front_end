// Native page scrolling drives the schedule. No wheel or touch events are trapped.
let releaseDay=()=>{}
function bindDay(restart=false){
 releaseDay()
 const track=$('.dayTrack')
 if(!track)return
 $('#dayNote').innerHTML=dayNote()
 const stage=$('.dayStage'),list=$('.timeline'),clip=$('.dayWindow')
 const rows=all('.timeline li'),photos=all('.dayFrames img')
 const header=$('header')
 let distance=0,travel=0,frame=0,current=0
 function highlight(index){
  if(current===index)return
  rows[current].removeAttribute('aria-current')
  rows[index].setAttribute('aria-current','step')
  for(const img of photos)img.setAttribute('aria-hidden',img.dataset.picture!==rows[index].dataset.scene)
  current=index
 }
 function paint(){
  frame=0
  const offset=header.offsetHeight-track.getBoundingClientRect().top
  if(!distance){
   let active=0
   rows.forEach((row,i)=>{if(row.getBoundingClientRect().top<=innerHeight*.5)active=i})
   highlight(active)
   return
  }
  const progress=Math.max(0,Math.min(1,offset/distance))
  list.style.transform='translateY('+(-progress*travel)+'px)'
  highlight(Math.round(progress*(rows.length-1)))
 }
 function measure(){
  track.classList.add('pinned')
  travel=list.offsetHeight-clip.clientHeight
  const usable=travel>0&&clip.clientHeight>=Math.max(...rows.map(r=>r.offsetHeight))*1.65
  distance=usable?Math.max(travel,rows.length*84):0
  track.classList.toggle('pinned',usable)
  track.style.setProperty('--day-scroll',distance+'px')
  if(!usable)list.style.transform=''
  paint()
 }
 function scroll(){if(!frame)frame=requestAnimationFrame(paint)}
 measure()
 if(restart&&track.getBoundingClientRect().top<header.offsetHeight)scrollBy(0,track.getBoundingClientRect().top-header.offsetHeight)
 const observer=new ResizeObserver(measure)
 for(const el of [list,stage,$('.dayHead'),header,$('main')])observer.observe(el)
 window.addEventListener('resize',measure)
 window.addEventListener('scroll',scroll,{passive:true})
 releaseDay=()=>{
  observer.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('resize',measure)
  window.removeEventListener('scroll',scroll)
 }
}
