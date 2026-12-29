// Use the same navy outlines and flat, overlapping shapes as the riverside landmarks.
function reasonDeck(){
 return `<div class="reasonDeck">${map(reasons,(reason,i)=>{
  const image=reasonPhotos[i]
  return `<article class="reasonCard">
   <img src="assets/hero-${image}.webp" alt="${pair(dayPhotos[image])}" width="540" height="420" loading="lazy">
   <div><h3>${pair(reason)}</h3><p>${pair(reason.slice(2))}</p></div>
  </article>`
 })}</div>`
}

const storyIcons={
 star:`<path fill="#ffdb80" d="M49 8 61 33 90 37 69 57 74 86 49 72 22 86 28 57 7 37 36 33Z"/>
 <path fill="#ffc229" stroke="none" d="m49 15 9 21 25 3-34 9-23 32 5-24Z"/>
 <path d="m77 9-6 12m14 1-5 4M15 12l6 11"/>`,
 book:`<path fill="#fff" d="M6 23Q27 14 49 29Q72 13 92 23V72Q70 66 49 79Q27 67 6 72Z"/>
 <path fill="#c9eefa" d="M49 29Q72 13 92 23V72Q70 66 49 79Z"/>
 <path stroke-width="3" d="M16 36q12-3 22 3M16 47q12-3 19 1"/>
 <path fill="#ffc229" stroke="none" d="M68 29q1 13 13 15-12 2-13 16-2-14-14-16 12-2 14-15"/>
 <path d="M9 85q10-8 20 0t20 0 20 0 20 0"/>`,
 crown:`<path fill="#ffdb80" d="m8 31 22 16 19-29 20 29 21-16-10 43H18Z"/>
 <path fill="#ffc229" d="M17 68h64v13H17Z"/><path fill="#f18b6d" d="m49 40 8 11-8 10-8-10Z"/>
 <g fill="#fff"><circle cx="9" cy="29" r="5"/><circle cx="49" cy="15" r="5"/><circle cx="89" cy="29" r="5"/></g>`,
 home:`<path fill="#fff" d="M17 43h64v41H17Z"/><path fill="#60c4f5" d="M6 44 49 9 92 44Z"/>
 <path fill="#ffdb80" d="M38 84V66a11 11 0 0 1 22 0v18Z"/>
 <path fill="#c7d988" d="M5 85q-5-13 6-13 10-16 15 0 10 0 5 13ZM68 85q-4-14 6-14 9-19 15 0 10 3 5 14Z"/>`,
 seed:`<path fill="#ffdb80" d="M19 65Q49 46 79 65L72 83H26Z"/>
 <path d="M48 58V42"/><path fill="#c7d988" d="M48 49Q19 52 15 23Q46 21 48 49ZM48 42Q48 13 83 12Q78 42 48 42Z"/>`,
 plan:`<path fill="#fff" d="M9 23 35 14 62 23 89 14V76L62 85 35 76 9 85Z"/>
 <path fill="#c9eefa" d="M35 14 62 23V85L35 76Z"/><path stroke-dasharray="4 7" d="M18 62Q24 35 42 53T75 35"/>
 <circle fill="#ffc229" cx="76" cy="32" r="8"/>`,
 flower:`<path d="M49 48v39"/><path fill="#c7d988" d="M49 82Q23 85 17 63Q39 59 49 82ZM49 76Q51 53 82 56Q74 79 49 76Z"/>
 <path fill="#f6a287" d="M35 22a14 14 0 0 1 28 0A14 14 0 0 1 72 49Q56 63 49 50Q35 64 26 48A14 14 0 0 1 35 22Z"/>
 <circle fill="#ffdb80" cx="49" cy="35" r="11"/>`
}
function storyIcon(key){
 return `<svg class="storyIcon" viewBox="0 0 98 98" aria-hidden="true">${storyIcons[key]}</svg>`
}

const horizonArt=`<svg class="storyScene" viewBox="0 0 226 176" aria-hidden="true">
 <path fill="#c9eefa" stroke="none" d="M12 119Q-4 36 88 21T213 99Q212 167 109 159T12 119"/>
 <path stroke-width="3" d="M24 61h44q-1-11-12-10-9-18-21 0-10-1-11 10ZM167 78q6-7 12 1 3-8 12-8M185 92q4-7 10-1 4-8 10-8"/>
 <path class="storyTrail" stroke-dasharray="4 7" stroke-width="2.5" d="M111 64Q120 14 158 30"/>
 <g class="guidingStar" transform="translate(143 -2) scale(.7)">${storyIcons.star}</g>
 <path fill="#60c4f5" d="M13 119q21-16 50 0t51 0 52 0 48 0q-11 40-102 40t-99-40Z"/>
 <g class="paperSail"><path fill="#fff" d="M50 109 103 45l48 64Z"/><path fill="#ffdb80" d="m103 45 3 64H50Z"/>
 <path fill="#f18b6d" d="M38 108h129l-28 29H68Z"/><path d="M38 108l42 13 22-13 24 13 41-13"/></g>
 <path fill="#c9eefa" d="M18 139q19-14 44-2t49 0 52 0 44 0"/><path stroke-width="3" d="M41 152q9 6 21 1m64 1q13 6 26-1"/>
</svg>`
const promiseArt=`<svg class="storyScene" viewBox="0 0 226 176" aria-hidden="true">
 <path fill="#ffedb5" stroke="none" d="M20 79Q36 3 144 21Q217 23 208 108Q194 170 99 161T20 79Z"/>
 <g transform="rotate(-8 113 100)">
 <path fill="#ffc229" d="M38 79 108 22q6-5 12 0l68 57v69H38Z"/>
 <g class="familyLetter"><rect x="58" y="35" width="110" height="95" rx="10" fill="#fff"/>
 <path fill="#f18b6d" d="M112 97 92 76c-15-20 8-34 20-17 14-17 36-1 21 17Z"/></g>
 <path fill="#60c4f5" d="m38 79 74 40 76-40v69H38Z"/><path fill="#c9eefa" d="m38 148 64-39q10-6 20 0l66 39Z"/>
 </g>
 <path d="M23 112h-13m20 15-12 6M182 42l9-12m3 24 15-6" stroke-width="3"/>
</svg>`

function principles(){
 const [vision,mission,values,promise]=english?en.values:about[1].blocks.map(b=>[b.title,b.text])
 return `<div id="values">
 <section class="principle storyPair">${horizonArt}<div><h3>${vision[0]}</h3><p>${vision[1]}</p></div></section>
 <section class="principle storyMission"><h3>${mission[0]}</h3>
  <ol>${map(missionSteps,(step,i)=>`<li>${storyIcon(['seed','plan','flower'][i])}<span>${pair(step)}</span></li>`)}</ol>
  <p>${pair(missionOutcome)}</p>
 </section>
 <section class="principle storyValues"><h3>${values[0]}</h3>
  <ul>${map(valueSymbols,([key,...copy])=>`<li>${storyIcon(key)}<div><strong>${pair(copy)}</strong><span>${pair(copy.slice(2))}</span></div></li>`)}</ul>
 </section>
 <section class="principle storyPair storyPromise"><div><h3>${promise[0]}</h3><p>${promise[1]}</p></div>${promiseArt}</section>
 </div>`
}
