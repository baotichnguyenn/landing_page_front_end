// Shared, illustrative activity photos. Each can be replaced independently in either gallery.
const activityPhotos={
 blocks:["album-blocks.jpg","Bộ xếp hình bằng gỗ","Wooden building blocks","14% 50%"],
 books:["album-books.jpg","Kệ sách thiếu nhi","Children’s bookshelf","0% 50%"],
 slide:["album-slide.jpg","Cầu trượt nhiều màu","Colourful playground slide"],
 paint:["album-paint.jpg","Cọ vẽ và bảng màu nước","Paintbrushes and watercolours"],
 music:["album-music.jpg","Đàn gõ nhiều màu","Rainbow xylophone"],
 garden:["album-garden.jpg","Chăm sóc cây non","Tending seedlings"],
 lunch:["album-lunch.jpg","Hộp cơm với rau và trái cây","Lunchbox with fruit and vegetables"],
 pool:["album-pool.jpg","Kính bơi và chân vịt bên hồ bơi","Goggles and fins by a swimming pool","50% 78%"],
 pencils:["album-pencils.jpg","Bút chì màu","Coloured pencils"],
 rings:["album-rings.jpg","Đồ chơi xếp vòng","Stacking rings"],
 craft:["album-craft.jpg","Cắt giấy màu","Cutting coloured paper"]
}
const galleryPhoto=item=>typeof item!=='string'?item:activityPhotos[item]||['hero-'+item+'.webp',...dayPhotos[item]]
const isSamplePhoto=file=>Object.values(activityPhotos).some(([name])=>file===name)
const sampleNote=()=>tr('Có sử dụng ảnh minh họa','Includes illustrative photos')

// Keys refer to the library above or dayPhotos. A [filename, vi, en, crop] tuple overrides a single slot.
const albumPhotos=[
 ['hero-classroom.webp',...dayPhotos.classroom,'62% 50%'],'kids-run','paint','chuong-trinh','banner3',
 'tin-tuc','rings','suc-khoe','slide','craft',
 'lunch','co-so','pencils','books','lien-he',
 'blocks','garden','pool','music','tuyen-sinh'
].map(galleryPhoto)

const albumPageSize=5
const albumPageCount=Math.ceil(albumPhotos.length/albumPageSize)
let albumPage=0
const albumCurrent=i=>Math.floor(i/albumPageSize)===albumPage
const albumPosition=()=>tr('Trang ','Page ')+(albumPage+1)+' / '+albumPageCount

function gallery(){
 return section('gallery',`<figure id="album" class="schoolGallery">
  <figcaption>${heading('gallery')}${albumPhotos.some(([file])=>isSamplePhoto(file))?'<small>'+sampleNote()+'</small>':''}</figcaption>
  <div class="albumGrid" id="albumGrid">
   ${map(albumPhotos,([file,vi,en,crop='50% 50%'],i)=>`<button type="button" class="galleryTile${albumCurrent(i)?' albumCurrent':''}" aria-haspopup="dialog">
    <img loading="lazy" src="assets/${file}" alt="${tr(vi,en)}" style="object-position:${crop}">
   </button>`)}
  </div>
  <div class="albumControls">
   <button type="button" class="circle" data-album-step="-1" aria-controls="albumGrid" aria-label="${tr('Trang ảnh trước','Previous photo page')}">←</button>
   <span aria-live="polite" aria-atomic="true">${albumPosition()}</span>
   <button type="button" class="circle" data-album-step="1" aria-controls="albumGrid" aria-label="${tr('Trang ảnh sau','Next photo page')}">→</button>
  </div>
 </figure>`,'tint')
}

// Keep all photos available to the shared viewer, even when only five are visible.
if(typeof document!=='undefined')document.addEventListener('click',event=>{
 const control=event.target.closest('[data-album-step]')
 if(!control)return
 albumPage=(albumPage+Number(control.dataset.albumStep)+albumPageCount)%albumPageCount
 const figure=control.closest('#album')
 figure.querySelectorAll('.galleryTile').forEach((tile,i)=>tile.classList.toggle('albumCurrent',albumCurrent(i)))
 figure.querySelector('.albumControls span').textContent=albumPosition()
})
