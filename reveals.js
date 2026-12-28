// Observe the moving parts of illustrations, leaving the continuous river and boat path fixed.
;(() => {
 if (!('IntersectionObserver' in window)) return
 const motion = matchMedia('(prefers-reduced-motion: no-preference)')
 const roots = document.querySelectorAll('main, footer')
 const targets = [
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

 function watch(element) {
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
   record.removedNodes.forEach(node => visit(node, element => observer.unobserve(element)))
   record.addedNodes.forEach(node => visit(node, watch))
  }
 })
 function sync() {
  changes.disconnect()
  observer.disconnect()
  if (!motion.matches) return
  roots.forEach(root => {
   visit(root, watch)
   changes.observe(root, {childList:true, subtree:true})
  })
 }
 motion.addEventListener('change', sync)
 sync()
})()
