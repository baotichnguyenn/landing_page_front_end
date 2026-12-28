// Decorative pictures. The adjacent menu and captions carry the text alternatives.
function mealArt(kind){
 const white='#fffdf3',sky='#9bdff5',gold='#ffda70',coral='#ff9174',leaf='#afd479'
 const circle=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
 const line=(d,fill='none')=>`<path d="${d}" fill="${fill}"/>`
 const smile=`<path d="M40 63v2m20-2v2m-14 2q4 5 8 0" fill="none"/>`
 const bowl=(fill,food)=>`<ellipse cx="50" cy="46" rx="38" ry="13" fill="${white}"/>${food}
  ${line('M12 46q38 20 76 0Q82 80 50 80T12 46Z',fill)}${smile}`
 const sprout=line('M51 42Q28 42 31 25q14 0 20 17Q51 22 69 23q1 17-18 19',leaf)
 const base=line('M32 36h36l-3 44H35z',white)
 const straw=line('M51 54l10-34h13v5h-9L56 54',coral)
 const noodles=line('M18 48q0-16 12-10 4-13 16-6 10-10 18 2 13-4 17 14M23 48q4-10 12-5 4-12 15-6 9-6 15 3 7-3 10 7M40 48q4-8 12-4 5-4 12 4',gold)
 const chicken=line('M61 49l8-13q-4-10 4-9 3-9 9-2 7 5-1 9 2 7-7 6l-8 13',white)+line('M60 38q17 4 12 18T48 72Q27 68 36 50q6-11 24-12Z','#e99c58')+line('M45 52q3-6 11-6')
 const rice=line('M17 48q-3-13 9-14-2-9 11-9 9-12 19-3 14-3 16 10 13 2 11 16',white)+line('M31 40l3-2m7-7 2 3m16-5 4 2m6 8 3 2')
 const fish=line('M24 50Q43 24 69 47L82 37v26L69 53Q43 76 24 50Z',coral)+circle(36,48,1,'navy')+line('M45 39q8 11 0 22m10-15q7 4 0 8')
 const broccoli=line('M45 45l3 18h9l1-17',leaf)+line('M37 47q-9-12 3-16 2-18 16-10 10-2 11 10 12 13-5 17-7 8-16 0z',leaf)
 const art={
  noodles:()=>bowl(sky,noodles),fishSoup:()=>bowl(gold,'<g transform="translate(16 8) scale(.69)">'+fish+'</g>'),
  soup:()=>bowl(sky,broccoli+circle(30,43,7,coral)+circle(67,43,6,gold)),
  chicken:()=>circle(50,50,35,white)+chicken+circle(30,34,7,leaf),
  fish:()=>circle(50,50,35,white)+fish+circle(51,30,7,gold),
  pasta:()=>bowl(coral,noodles+circle(60,42,6,coral)+circle(44,37,6,coral)),
  stew:()=>bowl(gold,line('M23 47l2-14 17-2 2 15m12 2-1-15 17 1 3 14',coral)+sprout),
  rice:()=>bowl(sky,rice+circle(47,41,6,gold)),
  burger:()=>line('M20 60h60v5q0 12-13 12H33Q20 77 20 65Z',gold)+line('M21 57q-10-13 5-13h48q16 0 5 13Z','#cc8050')+line('M20 42q-11 17 9 11l9 7 12-7 11 5 11-5q17 6 8-11',leaf)+line('M17 43q4-24 33-24t33 24z',gold)+line('M36 31l2-2m11 6 2-2m8-6 2 2'),
  melon:()=>line('M14 36a36 36 0 0 0 72 0Z',leaf)+line('M21 36a29 29 0 0 0 58 0Z',coral)+line('M39 47v2m11 5v2m11-9v2'),
  donut:()=>circle(50,52,31,gold)+line('M21 47a29 29 0 0 1 58 0q-4 18-13 8-8-3-10 8-6 10-13 0-1-13-10-6-9 7-12-10Z','#ffa6b8')+circle(50,47,10,white)+line('M32 40l3 2m8-12 1 3m15 3 3-2m5 11 2 2'),
  milk:()=>base+line('M32 36l8-12h21l7 12M40 24v-7h21v7',sky)+line('M33 48h34l-1 24H34Z',sky)+line('M50 52q-14 15 0 15t0-15Z',white),
  juice:()=>base+line('M33 45h34l-2 35H35z',gold)+straw+smile,
  yoghurt:()=>base+line('M32 36q1-11 13-12l5-7q3 10 12 9l6 10',white)+line('M29 36h42v7H29z',coral)+smile,
  bun:()=>line('M50 26Q25 24 20 52T50 77Q87 79 80 52T50 26Z',white)+line('M35 43q3-11 15-17-1 11 3 13m-3-13q11 6 14 15')+smile
 }
 if(art[kind])return `<svg viewBox="0 0 100 100" aria-hidden="true" stroke="#173970" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${art[kind]()}</svg>`
 const solids=kind==='porridge'
 const picture=solids?
  line('M20 43Q11 31 35 24q16-8 32 0 21 5 13 20',white)+line('M21 43q26-17 57 0','#ffe2a3')+
  line('M55 44l19-30q7-9 12-3 4 5-3 10L61 46Z',coral)+bowl(sky,line('M15 45q33-20 70 0q-33 19-70 0Z','#ffda8c')+line('M35 45l4-2m15 3 5-1m-11-5 3 1')) :
  circle(50,50,42,white)+circle(50,50,35,'#fff1c9')+'<g transform="translate(2 31) scale(.64)">'+bowl(white,rice)+'</g><g transform="translate(8 9) scale(.64)">'+broccoli+'</g>'+circle(58,31,8,coral)+circle(66,39,7,gold)+'<g transform="translate(28 28) scale(.67)">'+chicken+'</g>'
 return `<svg viewBox="-18 0 136 102" aria-hidden="true" stroke="#143675" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">
  <path d="M-11 50Q-9 2 47 5T111 49Q116 94 54 96T-11 50" stroke="none" fill="${solids?'#ffe5a2':'#bdeafa'}"/>
  <path d="M-2 23v57q2 4 4 0V46q6-1 6-7V23M3 23v14M-2 37v2q0 6 4 7M100 43v37q3 5 5 0V43c11-5 8-24-2-24s-14 19-3 24Z" fill="${white}"/>
  ${picture}<path d="M11 9q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9M92 71q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10" fill="#ffbe31" stroke="none"/>
 </svg>`
}

// Illustrative scenes only. Switch to approved photography through kitchenPhotos.
function kitchenArt(i){
 const paint=i?'#b1e1cf':'#9ad8f3'
 const fruit=(x,y,color)=>`<g transform="translate(${x} ${y})"><circle r="18" fill="${color}"/><path d="M0-14q-5-21 17-19Q16-16 0-18" fill="#a9d472"/><path d="M-11-4l3-4" stroke="white"/></g>`
 return `<svg viewBox="0 0 620 384" aria-hidden="true" stroke="#133974" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="#fffdf4">
  <path fill="${i?'#fff0c5':'#d0eef9'}" stroke="none" d="M0 0H620V384H0Z"/>
  <path d="M0 192H620M0 228H620M0 264H620M0 300H620M30 192v108m70 0V192m70 0v108m70 0V192m70 0v108m70 0V192m70 0v108m70 0V192m70 0v108" opacity=".16" stroke-width="2"/>
  <g transform="${i?'translate(620 0) scale(-1 1)':''}">
   <rect x="47" y="46" width="246" height="198" rx="18"/>
   <rect x="58" y="57" width="224" height="174" rx="10" fill="#99dcff"/>
   <g stroke="none"><circle cx="114" cy="111" r="29" fill="#ffdb65"/>
    <path d="M181 141q-3-25 19-22 11-46 46-17 16-3 20 17 14 3 11 22Z"/>
    <path d="M59 217V168q26-38 57 8 33-6 42 32 37-17 51-9 0-37 37-34 11-18 35-7v70H62Z" fill="#b6db8f"/>
   </g>
   <path d="M164 57h10v174h-10ZM58 144h224v9H58Z"/>
   <rect x="38" y="231" width="264" height="14" rx="6" fill="#ffdb75"/>
   <path d="M419 0v35m118-35v35" fill="none"/>
   <circle cx="419" cy="72" r="14"/><circle cx="537" cy="72" r="14"/>
   <path fill="#ffd566" d="M376 73q7-39 43-39t43 39ZM494 73q7-39 43-39t43 39Z"/>
   <path d="M344 129H582M366 130v42m48-42v42m117-42v42m33-42v42" fill="none"/>
   <circle cx="366" cy="192" r="26" fill="#ffad8d"/><circle cx="366" cy="192" r="17" fill="#fff2cb"/>
   <ellipse cx="414" cy="183" rx="10" ry="16"/>
   <path d="M520 169v20q11 19 22 0v-20m-11 0v21m23-18h20v32h-20z"/>
   <path d="M0 300H620V384H0Z" fill="${paint}"/>
   <path d="M13 315h173v82H13zm187 0h120v85H200zm134 0h262v82H334z"/>
   <path d="M72 332h52m109 0h52m91 0h175" stroke-width="6"/>
   <rect x="-5" y="282" width="635" height="20" rx="7" fill="#ffda85"/>
   <path d="M64 280v-61q0-30 28-30t27 30v9h-12v-9q0-17-15-17t-16 17v61Z" fill="#fff"/>
   <path d="M49 281h123m-39 0v-21h14v21"/>
   <path d="M238 244q-53-19-41-57 45 4 41 57-5-62 38-73 13 32-38 73 15-42 56-31-9 36-56 31" fill="#a4d679"/>
   <path d="M204 239h71l-10 42h-50Z" fill="#ff9c72"/>
   <rect x="353" y="266" width="230" height="15" rx="6" fill="#4775af"/>
   <path d="M387 218h-26q-20 0-3 15h29m147-15h30q18 0 0 15h-30"/>
   <path d="M382 209h165v28q-1 29-28 29H410q-28 0-28-29Z" fill="${i?'#ffa689':'#ffdb70'}"/>
   <path d="M383 211q12-32 81-32t83 32Z"/><rect x="445" y="166" width="38" height="13" rx="6" fill="#71b4ee"/>
   <path d="M443 232v5m42-5v5m-30 2q9 9 18 0" fill="none" stroke-width="5"/>
   <g class="kitchenSteam" fill="none" stroke="#4678ac"><path d="M448 151c-15-19 15-22 0-41m29 44c-15-15 12-28 0-43"/></g>
  </g>
  <path d="M-5 354H625V390H-5z" fill="#ffe2a6"/>
  ${fruit(242,308,'#ff8e71')}${fruit(275,304,'#ffcf57')}${fruit(306,309,'#afdb77')}
  <path d="M211 311h131q-9 43-65 43t-66-43Z" fill="#82d2f5"/>
  <path d="M384 331h107q0 23-52 23t-55-23Z"/><rect x="379" y="316" width="117" height="17" rx="8"/>
  <rect x="379" y="300" width="117" height="17" rx="8"/>
 </svg>`
}

