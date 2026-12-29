// Each campus and space has six independent slots. The initial photos illustrate school life.
const schoolPhoto=(id,crop)=>['hero-'+id+'.webp',...dayPhotos[id],crop]
// Replace any demo key with [filename, Vietnamese alt, English alt, optional crop position].
const roomPhotos=(...items)=>items.map(galleryPhoto)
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
 // Keys match the icon identifiers in content.js zones, independent of display order.
 campus:[
  { // Sun Ancora
   'lop-hoc':roomPhotos('classroom','blocks','chuong-trinh','tuyen-sinh','rings','co-so'),
   'thu-vien':roomPhotos('books','classroom','pencils','craft','tuyen-sinh','chuong-trinh'),
   'san-choi':roomPhotos('kids-run','slide','lien-he','banner3','tin-tuc','garden'),
   'my-thuat':roomPhotos('paint','tin-tuc','craft','pencils','chuong-trinh','tuyen-sinh'),
   'am-nhac':roomPhotos('music','co-so','banner3','classroom','chuong-trinh','rings'),
   vuon:roomPhotos('garden','banner3','tin-tuc','lien-he','kids-run','suc-khoe'),
   'nha-an':roomPhotos('suc-khoe','lunch','garden','classroom','chuong-trinh','banner3'),
   'the-chat':roomPhotos('pool','kids-run','slide','lien-he','banner3','rings')
  },
  { // D’Capitale
   'lop-hoc':roomPhotos('chuong-trinh','tuyen-sinh','classroom','rings','co-so','blocks'),
   'thu-vien':roomPhotos('classroom','books','tuyen-sinh','pencils','craft','co-so'),
   'san-choi':roomPhotos('slide','banner3','kids-run','garden','lien-he','tin-tuc'),
   'my-thuat':roomPhotos('tin-tuc','pencils','paint','tuyen-sinh','craft','chuong-trinh'),
   'am-nhac':roomPhotos('co-so','music','chuong-trinh','banner3','classroom','kids-run'),
   vuon:roomPhotos('banner3','garden','lien-he','tin-tuc','suc-khoe','kids-run'),
   'nha-an':roomPhotos('lunch','suc-khoe','classroom','garden','banner3','tuyen-sinh'),
   'the-chat':roomPhotos('kids-run','pool','lien-he','slide','rings','banner3')
  }
 ],
 kitchen:[
  [kitchenIllustrations.prep,kitchenScene(0),schoolPhoto('suc-khoe'),kitchenIllustrations.pantry,kitchenIllustrations.cook,kitchenIllustrations.wash],
  [kitchenIllustrations.cook,kitchenScene(1),kitchenIllustrations.wash,kitchenIllustrations.prep,schoolPhoto('suc-khoe'),kitchenIllustrations.pantry]
 ]
}
function schoolGallery(kind){
 const collection=gallerySets[kind][state.campus]
 const items=kind==='campus'?collection[zones[state.zone][4]]:collection
 const name=campuses[state.campus][0]
 const caption=kind==='campus'?pair(zones[state.zone])+' · '+name+(items.some(([file])=>isSamplePhoto(file))?' · '+sampleNote():''):
  name+(items.some(([file])=>file.includes('svg'))?tr(' · Hình ảnh minh họa',' · Illustrative views'):'')
 return `<figure class="schoolGallery"><div class="galleryMosaic">
  ${map(items,([file,vi,en,crop='50% 50%'])=>`<button type="button" class="galleryTile" aria-haspopup="dialog">
   <img src="${file.startsWith('data:')?file:'assets/'+file}" alt="${tr(vi,en)}" style="object-position:${crop}" loading="${kind==='campus'?'eager':'lazy'}">
  </button>`)}
 </div><figcaption>${caption}</figcaption></figure>`
}

// One native dialog for all galleries, including pictures on other mobile pages.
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
  dialog.querySelector('span').textContent=(index+1)+' / '+images.length+' · '+item.alt+(isSamplePhoto(item.getAttribute('src').split('/').pop())?tr(' (minh họa)',' (illustrative)'):'')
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
