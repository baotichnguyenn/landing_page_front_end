// Measure within the track so transforms on the page, scroll and sticky headers don't affect it.
const selectionTracks='.choices,.explore,.calendarGrid,#links'
function alignSelection(track){
 if(!track?.offsetWidth)return
 const nav=track.id==='links'
 const item=nav?track.querySelector('[aria-current="page"]')?.parentElement:track.querySelector('button[aria-pressed=true]')
 if(!item){
  track.removeAttribute('data-positioned')
  return
 }
 const rect=[item.offsetLeft,item.offsetTop,item.offsetWidth,nav?item.querySelector('button').offsetHeight:item.offsetHeight]
 const key=rect.join(',')
 if(track.dataset.positioned===key)return
 ;['x','y','width','height'].forEach((name,i)=>track.style.setProperty('--slider-'+name,rect[i]+'px'))
 track.dataset.positioned=key
}

const selectionObserver=new ResizeObserver(entries=>{
 const tracks=new Set(entries.map(({target})=>target.closest(selectionTracks)))
 tracks.forEach(alignSelection)
})
function bindSelections(){
 selectionObserver.disconnect()
 document.querySelectorAll(selectionTracks).forEach(track=>{
  selectionObserver.observe(track)
  for(const item of track.children)selectionObserver.observe(item)
  alignSelection(track)
 })
}

// Adjacent options remain ordinary buttons. Tab and Enter work alongside arrow shortcuts.
document.addEventListener('keydown',event=>{
 const track=event.target.closest('.choices,.explore')
 if(!track||event.altKey||event.metaKey||event.ctrlKey)return
 const buttons=Array.from(track.querySelectorAll('button:enabled'))
 const i=buttons.indexOf(event.target)
 if(i<0)return
 const cols=buttons.filter(item=>item.offsetTop===buttons[0].offsetTop).length
 const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}
 if(cols<buttons.length){
  next.ArrowUp=i-cols
  next.ArrowDown=i+cols
 }
 if(!Object.hasOwn(next,event.key))return
 event.preventDefault()
 const target=buttons[next[event.key]]
 if(!target||target===buttons[i])return
 target.focus({preventScroll:true})
 target.click()
})
