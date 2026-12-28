// Use six [filename, Vietnamese alt, English alt, optional crop position] entries per campus.
// The catalogue photographs illustrate school life, not verified images of a specific location.
const schoolPhoto=(id,crop)=>['hero-'+id+'.webp',...dayPhotos[id],crop]
const kitchenIllustrations={
 prep:['gallery-prep.svg','Sơ chế rau củ','Vegetable preparation'],
 wash:['gallery-wash.svg','Bồn rửa trong bếp','Kitchen sink'],
 pantry:['gallery-pantry.svg','Kệ đựng thực phẩm và dụng cụ','Pantry shelves'],
 cook:['gallery-cook.svg','Nồi súp trên bếp','Soup simmering on the stove']
}
function kitchenScene(i){
 const photo=kitchenPhotos[i]
 const file=photo||'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(kitchenArt(i).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))
 return [file,'Không gian bếp','Kitchen interior']
}
const gallerySets={
 campus:[
  [schoolPhoto('classroom','65% 48%'),schoolPhoto('kids-run'),schoolPhoto('chuong-trinh'),schoolPhoto('co-so'),schoolPhoto('tin-tuc'),schoolPhoto('lien-he')],
  [schoolPhoto('co-so'),schoolPhoto('tuyen-sinh'),schoolPhoto('banner3'),schoolPhoto('classroom','64% 50%'),schoolPhoto('lien-he'),schoolPhoto('chuong-trinh')]
 ],
 kitchen:[
  [kitchenIllustrations.prep,kitchenScene(0),schoolPhoto('suc-khoe'),kitchenIllustrations.pantry,kitchenIllustrations.cook,kitchenIllustrations.wash],
  [kitchenIllustrations.cook,kitchenScene(1),kitchenIllustrations.wash,kitchenIllustrations.prep,schoolPhoto('suc-khoe'),kitchenIllustrations.pantry]
 ]
}
function schoolGallery(kind){
 const items=gallerySets[kind][state.campus]
 const name=campuses[state.campus][0]
 const caption=kind==='campus'?tr('Hình ảnh sinh hoạt tại Columbus','School life at Columbus'):
  name+(items.some(([file])=>file.includes('svg'))?tr(' · Hình ảnh minh họa',' · Illustrative views'):'')
 return `<figure class="schoolGallery"><div class="galleryMosaic">
  ${map(items,([file,vi,en,crop='50% 50%'])=>`<button type="button" class="galleryTile" aria-haspopup="dialog">
   <img src="${file.startsWith('data:')?file:'assets/'+file}" alt="${tr(vi,en)}" style="object-position:${crop}" loading="${kind==='campus'?'eager':'lazy'}">
  </button>`)}
 </div><figcaption>${caption}</figcaption></figure>`
}

// One native dialog for either grid. All six images remain reachable on small screens.
function openGallery(tile){
 const gallery=tile.closest('.schoolGallery')
 const images=Array.from(gallery.querySelectorAll('.galleryTile img'))
 let index=images.indexOf(tile.querySelector('img'))
 const dialog=document.createElement('dialog')
 dialog.className='galleryViewer'
 dialog.setAttribute('aria-label',gallery.querySelector('figcaption').textContent)
 dialog.innerHTML=`<button type="button" class="galleryClose" autofocus aria-label="${tr('Đóng','Close')}">×</button>
  <img alt=""><div class="galleryControls">
   <button type="button" class="galleryPrev" aria-label="${tr('Ảnh trước','Previous image')}">←</button>
   <span aria-live="polite" aria-atomic="true"></span>
   <button type="button" class="galleryNext" aria-label="${tr('Ảnh sau','Next image')}">→</button>
  </div>`
 function show(offset){
  index=(index+offset+images.length)%images.length
  const item=images[index]
  dialog.querySelector('img').src=item.src
  dialog.querySelector('span').textContent=(index+1)+' / '+images.length+' · '+item.alt
 }
 const close=()=>dialog.close()
 dialog.querySelector('.galleryClose').onclick=close
 dialog.querySelector('.galleryPrev').onclick=()=>show(-1)
 dialog.querySelector('.galleryNext').onclick=()=>show(1)
 dialog.onclick=event=>{if(event.target===dialog)close()}
 dialog.onkeydown=event=>{
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
   event.preventDefault()
   show(event.key==='ArrowLeft'?-1:1)
  }
 }
 dialog.onclose=()=>{
  window.removeEventListener('hashchange',close)
  dialog.remove()
  if(tile.isConnected&&tile.offsetWidth)tile.focus({preventScroll:true})
 }
 window.addEventListener('hashchange',close)
 document.body.append(dialog)
 show(0)
 dialog.showModal()
}
document.addEventListener('click',event=>{
 const tile=event.target.closest('.galleryTile')
 if(tile)openGallery(tile)
})
