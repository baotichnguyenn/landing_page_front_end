// Observe the moving parts of illustrations, leaving the continuous river and boat path fixed.
;(() => {
 if (!('IntersectionObserver' in window)) return
 const motion = matchMedia('(prefers-reduced-motion: no-preference)')
 const roots = document.querySelectorAll('main, footer')
 const storyTargets='.reasonDeck, .principle'
 const targets = [
  storyTargets,
  'img:not(.dayFrames img, .galleryTile img)', '.galleryTile', '.dayFrames',
  '.foodStory svg', '.course svg', '.landmark', '.rushes',
  '.valley .academy', '.valley .grove', '.valley .bridge', '.lighthouse'
 ].join(', ')

 const observer = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
   if (!isIntersecting || !motion.matches || !target.isConnected) continue
   observer.unobserve(target)
   target.classList.add('mediaArrival')
   // Move the beam and tower in sync even when they meet the viewport separately.
   if (target.matches('.lighthouse')) target.parentElement.querySelector('.lightshaft')?.classList.add('mediaArrival')
  }
 })

 // Trigger the whole group as its first row reaches the reading area.
 const storyObserver = new IntersectionObserver(entries => {
  for (const {target,isIntersecting,intersectionRatio,rootBounds} of entries) {
   if(!isIntersecting || (intersectionRatio<.14 && rootBounds?.height>270) || !motion.matches || !target.isConnected)continue
   storyObserver.unobserve(target)
   target.classList.replace('awaiting','dealt')
  }
 }, {rootMargin:'0px 0px -72px',threshold:.14})
 function watch(element) {
  if(element.matches(storyTargets)){
   if(!element.classList.contains('dealt')){
    element.classList.add('awaiting')
    storyObserver.observe(element)
   }
   return
  }
  if (!element.classList.contains('mediaArrival')) observer.observe(element)
 }
 function visit(node, callback) {
  if (node.nodeType !== Node.ELEMENT_NODE) return
  if (node.matches(targets)) callback(node)
  node.querySelectorAll(targets).forEach(callback)
 }

 // Campus, language, menu and route changes replace only parts of the page.
 const changes = new MutationObserver(records => {
  for (const record of records) {
   record.removedNodes.forEach(node => visit(node, element => {observer.unobserve(element);storyObserver.unobserve(element)}))
   record.addedNodes.forEach(node => visit(node, watch))
  }
 })
 function sync() {
  changes.disconnect()
  observer.disconnect()
  storyObserver.disconnect()
  if (!motion.matches) {
   document.querySelectorAll('.awaiting').forEach(el=>el.classList.remove('awaiting'))
   return
  }
  roots.forEach(root => {
   visit(root, watch)
   changes.observe(root, {childList:true, subtree:true})
  })
 }
 motion.addEventListener('change', sync)
 sync()
})()
