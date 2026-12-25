// Shared by the full site and the standalone curriculum pages.
function dismissContactPanels(event){
 document.querySelectorAll('.channels details[open]').forEach(item=>{
  if(!item.contains(event.target))item.open=false
 })
}
document.addEventListener('click',dismissContactPanels)
document.addEventListener('focusin',dismissContactPanels)
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return
 const item=document.querySelector('.channels details[open]')
 if(item){
  item.open=false
  item.querySelector('summary').focus()
 }
})
