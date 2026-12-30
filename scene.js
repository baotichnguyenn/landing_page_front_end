// The valley and bends share the same 1,440-unit banks. The channel leaves at x=1,336.
const landscape = `<svg class="drawing valley" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
<defs><g id="pine">
     <path fill="var(--leaf)" d="M-6-123Q-20-97-36-81l17-2-26 35 20-3Q-35-31-52-15q48 3 95-6L17-53l17 1-24-33 14 2q-15-21-30-40Z"/>
     <path class="pen" d="M-5-84Q-1-29 0 0M-17-71l14 10 13-13M-25-44l23 12 20-17"/>
    </g>
    <g id="elm">
     <path fill="var(--leaf)" d="M-3-122C-30-119-45-63-32-39Q-17-14 12-24C45-37 33-95 11-116Q5-124-3-122Z"/>
     <path class="pen" d="M-1-88Q2-60 0 0M-18-66l19 15 16-23M1-38l9-10"/>
    </g>
    <g id="puff">
     <path d="M2 45Q-1 21 25 25C32-7 74-9 82 23Q108 10 117 43Q77 48 2 45Z" fill="var(--cloud)" stroke="none"/>
     <path class="pen" d="M-2 41Q2 18 23 21C31-9 73-13 80 18Q105 6 113 39L80 42m-8 0q-21 3-61 1"/>
    </g>
    <g id="twinkle"><path d="M0-17Q3-2 14 0 2 4 0 17-4 4-15 1-2-3 0-17Z" fill="#ffc644"/></g>
    <g id="pane" stroke-width="3.8">
     <path d="M0 1l1-23C1-41 24-41 24-23L25 0Z" fill="var(--window)"/>
     <path class="pen" d="M12-33v33M1-16l23-1M-3 4l32-1"/>
    </g>
    <g id="wave" class="pen"><path d="M0 0q16 13 30-1Q44 12 60 0"/></g>

<g id="reed" stroke-width="3">
 <path fill="var(--leaf)" d="M0 0q-5-25-19-27Q-17-7 0 0Q4-29 20-32Q17-10 0 0Z"/>
 <path d="M1-5q-3-22 1-39"/>
 <path d="M3-39l1-11" stroke="#f7ad42" stroke-width="6"/>
</g>
<g id="bush" stroke-width="3.5">
 <path d="M0 1Q-6-31 16-23C15-57 60-54 55-21Q80-38 83-1Z" fill="var(--leaf)"/>
 <path d="M26-13l4 4m8-8 5 6" class="pen"/>
</g>
</defs>
<g stroke="none">
 <path fill="var(--mist)" d="M0 352Q112 291 237 401T496 448T805 463T1120 402T1440 310V670H0Z"/>
 <path fill="var(--skywash)" d="M0 403Q115 351 270 441T572 461T860 479T1120 437T1440 392V685H0Z"/>
 <path fill="var(--sage)" d="M0 436Q92 390 238 451T549 472Q658 456 825 493C1002 520 1225 373 1440 454L1440 680H0Z"/>
 <path fill="var(--meadow)" d="M0 512Q186 450 369 496T735 520C1030 538 1067 444 1440 493V666Q1240 624 1050 625T559 652T0 708Z"/>
 <path fill="var(--paper)" d="M0 628C298 550 416 673 640 649S1116 540 1440 626V800H0Z"/>
</g>
<g class="clouds" stroke="var(--skyline)"><use href="#puff" transform="translate(75 230) scale(.88)"/><use href="#puff" transform="translate(315 337) scale(.64)"/><use href="#puff" transform="translate(1290 249) scale(.85)"/><use href="#puff" transform="translate(955 283) scale(.62)"/></g>
<g transform="translate(1230 180)" stroke="var(--skyline)" stroke-width="3.5">
<g class="daylight"><circle r="34" fill="#ffc229"/><path transform="rotate(0)" d="M0 -47l1 -15"/><path transform="rotate(30)" d="M0 -47l1 -15"/><path transform="rotate(60)" d="M0 -47l1 -15"/><path transform="rotate(90)" d="M0 -47l1 -15"/><path transform="rotate(120)" d="M0 -47l1 -15"/><path transform="rotate(150)" d="M0 -47l1 -15"/><path transform="rotate(180)" d="M0 -47l1 -15"/><path transform="rotate(210)" d="M0 -47l1 -15"/><path transform="rotate(240)" d="M0 -47l1 -15"/><path transform="rotate(270)" d="M0 -47l1 -15"/><path transform="rotate(300)" d="M0 -47l1 -15"/><path transform="rotate(330)" d="M0 -47l1 -15"/></g>
<path class="moon" fill="#ffdb80" d="M5-44A45 45 0 1 0 43 12Q-6 16 5-44"/></g>
<g class="birds" stroke="var(--skyline)" stroke-width="3.5"><path d="M235 280q11-5 21 6q7-14 22-13m-7 32q9-5 17 4q8-13 18-11M846 422q13-6 24 7q7-16 24-13m17-26q9-3 16 5q6-11 16-9"/></g>
<use class="spark" href="#twinkle" transform="translate(334 187) scale(1.35)"/><use href="#twinkle" transform="translate(1330 342) scale(.8)"/>

<!-- The distant river comes from the low hills, under the footbridge. -->
<g stroke="none">
 <path fill="var(--shallows)" d="M463 463C690 486 152 486 224 559C296 633 556 492 835 534S1444 618 1396 805H1276C1313 752 1010 649 804 686C446 757 96 649 152 550C205 461 644 488 463 463Z"/>
 <path fill="var(--stream)" d="M463 463C679 486 130 486 213 566S559 512 834 554C1171 605 1382 650 1382 804H1290C1291 710 1021 639 807 672C461 724 108 650 163 550C219 468 637 488 463 463Z"/>
 <path fill="var(--current)" d="M166 558C130 644 455 689 633 660C898 615 1230 641 1310 767C1196 647 972 612 648 644C394 669 146 624 166 558Z"/>
 <path fill="var(--current)" d="M1274 692Q1328 738 1328 801L1344 801Q1344 746 1274 692"/>
</g>
<g stroke="var(--foam)" stroke-width="3">
 <path d="M328 503q72-15 117-15M185 548q-43 48 84 84M233 575q43 28 128 11M430 674q108 10 160-2M897 588q101 3 174 23M1146 676q69 13 112 46"/>
 <use href="#wave" transform="translate(395 615) scale(.8)"/>
 <use href="#wave" transform="translate(920 631) scale(.8)"/>
 <use href="#wave" transform="translate(1123 634) scale(.64)"/>
</g>
<!-- Footpath to school and paired rows of trees. -->
<g class="schoolPath">
<path fill="var(--path)" stroke="none" d="M1172 506C1252 557 1117 534 1046 562L1118 578C1191 548 1308 555 1200 503Z"/>
<path class="pen" stroke-dasharray="8 12" d="M1183 508C1290 550 1142 537 1079 566"/>
</g>
<g class="academy" transform="translate(582 12) scale(.86)">
 <use href="#elm" transform="translate(538 588) rotate(-5) scale(1.08)"/>
 <use href="#pine" transform="translate(895 569) scale(.92)"/>
 <use href="#elm" transform="translate(842 599) rotate(7) scale(1.04)"/>
 <!-- Schoolhouse. -->
   <g transform="rotate(-1 698 582)">
    <path d="M583 579L581 495 811 494 815 579Q703 586 583 579Z" fill="var(--white)"/>
    <path d="M565 498L596 454Q660 458 796 450L833 495Q744 499 565 498Z" fill="var(--coral)"/>
    <path class="pen" d="M698 430l1-49"/>
    <path class="flag" d="M702 385Q723 380 749 391L702 404Z" fill="#ffbf41"/>
    <path d="M649 581L647 475 698 429 754 478 754 581Z" fill="var(--white)"/>
    <path d="M625 475L698 412 775 473 763 485 698 432 637 486Z" fill="var(--coral)"/>
    <path fill="var(--navy)" d="M677 581l1-35C678 516 723 515 723 546L722 581Z"/>
    <path d="M701 536l-1 41" stroke="var(--path)" stroke-width="3"/>
    <circle cx="700" cy="487" r="24" fill="var(--path)"/>
    <path class="pen" d="M686 478l14 10 1-17m-4 17 3 2"/>
    <use href="#pane" x="593" y="551"/><use href="#pane" x="768" y="551"/>
    <path class="pen" d="M569 584q77 2 97 0m66 1 100-3M665 591l70-1"/>
   </g>
   </g>

<g class="grove">
 <use href="#pine" transform="translate(76 515) rotate(-4) scale(1.2)"/>
 <use href="#elm" transform="translate(152 490) rotate(6) scale(.86)"/>
 <use href="#bush" transform="translate(105 526)"/>
 <use href="#elm" transform="translate(451 534) scale(.8)"/>
 <use href="#pine" transform="translate(529 519) scale(.5)"/>
 <use href="#bush" transform="translate(383 544) scale(.7)"/>
</g>
<g class="bridge" transform="rotate(3 295 525)" stroke-width="4">
 <path d="M183 529Q266 409 395 524L389 548Q279 451 193 552Z" fill="var(--path)"/>
 <path d="M181 515Q281 376 397 509M187 525l-5-25M231 486l-4-27m56 12-1-33m59 45 4-27m45 65 7-21"/>
 <path class="pen" d="M201 520Q277 431 377 516M227 495l10 12m7-23 9 15m14-20 2 13m16-15 1 12m21-10-4 14m28-7-9 14m26-5-8 12"/>
</g>
<use href="#reed" transform="translate(136 594) rotate(-14)"/>
<use href="#reed" transform="translate(977 552) scale(.72)"/>
<use href="#bush" transform="translate(1341 586) scale(.83)"/>
<use href="#reed" transform="translate(1020 722) scale(1.08)"/>
<path data-voyage fill="none" stroke="none" d="M722 606 C865 585 1071 622 1204 677 Q1336 728 1336 800"/>

</svg>`

// Class landmarks use the same pen, fills and rounded joins as the opening.
const landmarks=[
 // Seedling
 `<path fill="var(--leaf)" d="M74 62Q28 60 25 21Q61 15 74 62M73 55Q71 10 118 12Q116 49 73 55Z"/>
 <path d="M73 76Q78 47 99 30M46 36Q62 44 73 62"/>
 <path fill="var(--coral)" d="M36 76L47 119Q75 128 101 119L111 74Z"/>
 <rect x="31" y="66" width="85" height="17" rx="6" fill="#ffdb80"/>
 <path d="M59 98v3m29-3v3m-20 5q6 6 12 0"/> `,
 // Toy train
 `<path fill="var(--coral)" d="M12 39H76V106H13Z"/>
 <path fill="var(--window)" d="M25 52H64V82H25Z"/>
 <path fill="#ffdb80" d="M73 68H114Q134 70 130 103H73ZM90 67V42H112V67M5 41Q7 19 44 20T83 41Z"/>
 <path fill="var(--navy)" d="M83 32h35v13H83Z"/>
 <path d="M7 101H138L141 110H6Z" fill="var(--navy)"/>
 <circle cx="43" cy="110" r="15" fill="var(--white)"/><circle cx="109" cy="110" r="15" fill="var(--white)"/>
 <path d="M38 110h10m56 0h10M93 81v9m12-9v9"/>`,
 // Slide
 `<path d="M23 124L51 42H94L124 124M29 101H53M36 80h22m-13-21h21"/>
 <path fill="#ffdb80" d="M52 47Q69 42 81 56C103 76 88 108 135 107L136 121C62 128 90 66 52 63Z"/>
 <path d="M58 47V13l35 11-33 10" fill="var(--coral)"/>
 <path d="M50 65L43 123M78 88H52" />`,
 // Art studio
 `<path d="M68 7L23 125M78 8L123 125M73 13v106"/>
 <path fill="var(--white)" d="M26 22L118 19L124 96L23 98Z"/>
 <circle cx="91" cy="46" r="13" fill="#ffdb80"/>
 <path d="M36 83L64 44L88 80Z" fill="var(--leaf)"/>
 <path d="M70 82L93 61L113 81Z" fill="#60c4f5"/>
 <path d="M16 96H131V106H16Z" fill="var(--coral)"/>`,
 // Telescope
 `<path d="M65 67L26 123M67 68L104 123M67 68V116"/>
 <g transform="rotate(-28 71 54)">
 <path d="M10 48H53V65H10Z" fill="var(--coral)"/>
 <path d="M37 41L123 28V85L37 72Z" fill="#ffdb80"/>
 <path d="M107 30V83M52 40V73"/>
 <rect x="118" y="23" width="15" height="65" rx="5" fill="var(--window)"/></g>
 <circle cx="66" cy="71" r="11" fill="var(--white)"/>`,
 // A rocket rising from an open book
 `<path d="M8 92Q41 82 71 102Q96 80 135 89L142 118Q105 107 72 123Q37 108 5 119Z" fill="var(--white)"/>
 <path d="M71 102l1 20M9 109q32-7 53 3m22-2q23-12 53-2"/>
 <g transform="rotate(21 75 59)">
 <path fill="var(--coral)" d="M55 42Q33 56 36 78L61 68M88 40Q111 51 109 77L87 68"/>
 <path fill="var(--white)" d="M54 70Q42 39 73 6Q101 34 90 70Z"/>
 <path fill="var(--coral)" d="M57 29L73 6L88 29Z"/>
 <circle cx="72" cy="47" r="10" fill="var(--window)"/>
 <path d="M62 72Q62 86 73 94Q85 83 83 72Z" fill="#ffc229"/></g>`
]

function landing(index){
 const c=classes[index]
 const age=english?c.age.replace('tháng','months').replace('tuổi','years'):c.age
 const action=tr('Xem thời khóa biểu','View timetable')
 return `<a class="landing" href="#day" data-grade="${index}" aria-label="${c.name}, ${age} · ${action}" title="${action}">
 <svg class="drawing landmark" aria-hidden="true" viewBox="0 0 150 142">
 <ellipse cx="73" cy="123" rx="72" ry="14" fill="var(--sage)" stroke="none"/>
 ${landmarks[index]}</svg>
 <span><strong>${c.name} <span aria-hidden="true">↗</span></strong><small>${age}</small></span></a>`
}

// A bend ends with vertical tangents so it can meet any length of bank.
// Layered paths keep the palette continuous even when an accordion opens.
function channel(path){
 return `<g fill="none" class="channel">
 <path stroke="var(--shallows)" stroke-width="120" d="${path}"/>
 <path data-voyage stroke="var(--stream)" stroke-width="92" d="${path}"/>

 </g>`
}
function bank(right,atShore=false){
 // A shallow bend fits the short approach to the sea behind the invitation.
 if(atShore)return `<svg aria-hidden="true" class="bank" viewBox="0 0 220 160" preserveAspectRatio="none">
  ${channel('M104 -2C104 34 92 56 92 80S104 120 104 162')}
  <path fill="var(--current)" d="M131 4Q110 95 133 151Q99 105 131 4Z"/>
  <path fill="none" stroke="var(--foam)" stroke-width="3" stroke-linecap="round" d="M88 20l-5 22M75 99q0 10 4 18"/>
 </svg>`

 return `<svg aria-hidden="true" class="bank ${right?'east':''}" viewBox="0 0 220 600" preserveAspectRatio="none">
 ${channel('M104 -3C104 124 39 183 98 306S104 499 104 603')}
 <path fill="var(--current)" d="M130 59C101 177 73 202 139 332Q162 400 109 494Q148 380 109 310C64 225 91 142 130 59Z"/>
 <g stroke="var(--foam)" fill="none" stroke-width="3.5" stroke-linecap="round">
 <path d="M90 66Q87 91 79 110M64 193q-4 15-3 26M132 347q8 23 8 50M106 466l-4 22"/>
 </g></svg>`
}
function bend(grade,right,fromNight,toNight){
 const change=fromNight===toNight?'':fromNight?'dawn':'dusk'
 const darkLabel=grade===3?toNight:fromNight
 const stops=change?['shallows','stream','current'].map(key=>`
  <linearGradient id="${key}-${grade}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="300">
   <stop stop-color="var(--${fromNight?'night':'day'}-${key})"/>
   <stop offset="1" stop-color="var(--${toNight?'night':'day'}-${key})"/>
  </linearGradient>`).join(''):''
 const paint=change?`style="--shallows:url(#shallows-${grade});--stream:url(#stream-${grade});--current:url(#current-${grade})"`:''

 const shape=grade%3===0
  ?'M104 -3C104 194 461 31 712 134S1336 110 1336 303'
  :'M104 -3C104 159 500 274 763 169S1336 99 1336 303'
 return `<div class="riverTurn ${change} ${darkLabel?'night':''} ${right?'fromEast':''} bend${grade}">
 <svg class="turnArt" ${paint} viewBox="0 0 1440 300" aria-hidden="true" preserveAspectRatio="none">
 <defs>${stops}</defs>
 ${channel(shape)}
 <path fill="var(--current)" d="${grade===3?'M123 52C236 171 487 47 684 126S1094 180 1210 189C1102 177 866 197 704 118S234 146 123 52Z':'M138 71C284 244 542 278 755 192Q1053 64 1238 152Q1066 32 760 168C576 243 279 243 138 71Z'}"/>
 <g stroke="var(--foam)" fill="none" stroke-width="4" stroke-linecap="round">
 ${grade===3?'<path d="M148 73q35 28 136 24m205 18q41-5 90 1m220 44q30 18 76 12m255 8q54-9 101 0"/>':'<path d="M190 80q30 25 88 38m257 72q23 14 48 0q28 14 52 0m217-65q53-19 137-20m130 0q77 10 96 24"/>'}
 </g></svg>
 ${landing(grade)}
 <svg class="drawing rushes" aria-hidden="true" viewBox="0 0 200 90">
 <path stroke="none" fill="var(--sage)" d="M2 68Q46 54 101 62T198 70Q133 85 2 68"/>
 <use href="#reed" transform="translate(62 66) scale(1.13)"/>
 <use href="#reed" transform="translate(93 68) scale(.76)"/>
 <path d="M128 66l-3-9m12 10 6-12" stroke="var(--leaf)"/></svg></div>`
}

// Match the 120 / 92 unit banks, then let the current fan out into the sea.
function riverMouth(){
 return `<svg class="mouth" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="estuary" x1="0" y1="0" x2="0" y2="1">
  <stop offset=".49" stop-color="white"/><stop offset=".88" stop-color="white" stop-opacity="0"/>
 </linearGradient><mask id="brackish"><rect width="1440" height="100" fill="url(#estuary)"/></mask></defs>
 <g mask="url(#brackish)">
  <path fill="var(--shallows)" d="M44-2C44 39 0 29-22 75L264 88C241 56 164 48 164-2Z"/>
  <path fill="var(--stream)" d="M58-2C58 31 31 38 17 70L239 85C225 54 150 46 150-2Z"/>
  <path fill="var(--current)" d="M134 4Q134 46 214 63Q138 53 134 4Z"/>
  <path fill="none" stroke="var(--foam)" stroke-width="3.2" stroke-linecap="round" d="M85 13q-1 10-6 15m16 14q5 7 24 12"/>
 </g>
 <path data-voyage fill="none" d="M104 0C104 42 62 54 152 96"/>
 </svg>`
}

// Stretch the shoreline to the viewport. The beacon keeps its own proportions.
function harbour(alongRiver){
 return `<div class="harbour" aria-hidden="true">
 <svg class="headlands" viewBox="0 0 1440 100" preserveAspectRatio="none">
  <g fill="var(--sea-mist)">
   <path d="M0 80Q80 65 148 78T291 81C411 52 433 91 541 88S667 76 756 90Q864 99 925 78T1067 69C1209 94 1340 38 1440 52V100H0Z"/>
   <path opacity=".6" d="M165 52Q194 48 216 49Q237 37 266 45Q276 40 298 48L345 51Q257 55 165 52M880 40Q925 34 938 34Q961 21 990 32L1045 38Z"/>
  </g>
  <path fill="var(--cape)" opacity=".65" d="M0 52C70 77 93 65 142 81S245 81 323 92L421 100H0ZM748 100Q832 87 878 91T969 86Q1010 79 1067 88Q1093 86 1115 81T1196 83L1440 62V100Z"/>
  <path fill="var(--cape)" d="M0 71C105 98 154 83 231 100H0ZM1051 100C1187 79 1183 97 1303 73S1401 55 1440 52V100Z"/>
 </svg>
 <div class="sea">
  <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
   <path fill="var(--surf)" opacity=".23" d="M0 0H1440V12Q1350 4 1246 17T1033 19Q880 6 759 17T511 11T222 16T0 27Z"/>
   <path fill="#123460" opacity=".3" d="M0 59Q122 34 217 58T430 69T648 61Q829 80 924 55T1196 56T1440 35V150H0Z"/>
   <path fill="#102950" opacity=".43" d="M0 68Q134 108 325 80T625 84Q778 109 933 78T1181 83Q1299 99 1440 72V150H0Z"/>
   <g fill="none" stroke-linecap="round" stroke-width="2" stroke="var(--spindrift)">
    <path opacity=".75" d="M7 11h29m73 11h70m12-2h6m30-11h31M1082 11h48m-20 12h9m21 8h24m-13 3h9M1353 22h43m12-4h8M21 48h28m8 0h6m146-9h19M1125 58h29m214-10h35"/>
    <path opacity=".52" d="M19 66q10 5 20-1q10 5 20-1M1107 33q10 6 20 0q10 6 20 0M1333 38q11 5 21-1q10 6 21 0"/>
   </g>
  </svg>
 </div>
 ${alongRiver?riverMouth():''}
 <div class="lightshaft"></div>
 <svg class="lighthouse" viewBox="0 0 240 164">
  <defs>
   <radialGradient id="lantern-glow"><stop stop-color="#fffde1"/><stop offset=".24" stop-color="#ffe281" stop-opacity=".83"/><stop offset="1" stop-color="#ffcd55" stop-opacity="0"/></radialGradient>
  </defs>
  <g stroke="#233c60" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2">
   <path fill="#526986" d="M57 107L61 97L76 91L84 93L99 87L114 91L135 86L158 93L169 91L181 99L187 107Z"/>
   <path fill="#fff6df" d="M108 94L113 39H127L133 94Z"/>
   <path fill="#f18262" stroke="none" d="M112 60L128 49L129 61L111 73ZM110 81L130 69L131 81L109 93Z"/>
   <path fill="#183761" d="M120 83q-3 0-3 4v7h6v-7q0-4-3-4M120 49v3m0 15v3"/>
   <path fill="#ffcd50" d="M111 39V25H129V39Z"/>
   <path fill="none" d="M120 17V9M106 38V32H134V38"/>
   <path fill="#f17d58" d="M106 25L120 14L134 25ZM105 37H135L132 42H108Z"/>
   <path fill="#fff6df" d="M144 94V83L153 75L163 83V94Z"/>
   <path fill="#f3805c" d="M141 84L153 74L166 84Z"/>
   <path d="M153 89v2"/>
   <path stroke="#274768" fill="#274768" d="M39 109L54 104L70 104L82 96L92 98L101 92L120 96L131 92L143 96L166 94L185 105L201 106L208 109Z"/>
   <path fill="none" stroke="#829abb" d="M76 104l7-5 7 1m18-3 9 2m28 0 18-2 8 5"/>
   <path fill="none" d="M26 35q6-1 10 5q2-7 9-8M56 47q4-1 7 3q2-5 7-5M204 61q4-4 8-2q0-5 5-7"/>
  </g>
  <circle cx="120" cy="31" r="29" fill="url(#lantern-glow)"/>
  <circle cx="120" cy="31" r="4.3" fill="#fffce0"/>
  <g fill="none" stroke-width="2.4" stroke-linecap="round">
   <path stroke="#b7e6f9" d="M22 111h47m19 2h13m53-1h35m12 1h17m-75 10h10m-90-3h19m-31 13h13m125-9h8"/>
   <path stroke="#ffdf86" d="M102 111h41m-45 6h29m7 0h5m-28 5h21m-27 5h12m7 1h11m-21 6h13m-7 7h9m-16 7h6"/>
  </g>
 </svg>
 </div>`
}


const riverBoat = `<svg class="drawing boat" width="180" height="180" viewBox="0 0 180 180" aria-hidden="true"><g class="sail">
    <path d="M93 140Q90 73 93 7" fill="none"/>
    <path class="flag" d="M91 11Q72 17 50 9L58 20 49 30Q74 36 92 28Z" fill="var(--coral)"/>
    <path d="M84 37Q26 60 12 117L84 113Z" fill="#fffaf0"/>
    <path d="M102 46Q143 70 161 112L102 115Z" fill="#ffd05a"/>
    <path d="M116 67l16 17m-9 0 5 6" class="pen"/>
    <image href="assets/crest.svg" x="41" y="68" width="35" height="41"/>
    <path d="M5 126Q84 130 175 120Q159 152 135 162Q82 167 43 162Q19 152 5 126Z" fill="var(--navy)"/>
    <path d="M14 134Q79 139 165 129" fill="none" stroke="#fff6dc" stroke-width="3"/>
    <g stroke="#fff6dc" stroke-width="3">
     <circle class="port" cx="58" cy="149" r="7"/><circle class="port" cx="90" cy="149" r="7"/><circle class="port" cx="122" cy="147" r="7"/>
    </g>
    <path d="M13 167q31-8 71 0t82-4" class="pen" stroke="var(--foam)"/>
   </g></svg>`

// Measure only after a layout change. Each route is in its own SVG coordinate
// system, so convert to document pixels before interpolating across the joins.
let releaseRiver=()=>{}
function bindRiver(){
 releaseRiver()
 const boat=document.querySelector('.boat')
 if(!boat)return
 const courses=[...document.querySelectorAll('[data-voyage]')].map(path=>{
  const length=path.getTotalLength()
  const count=Math.ceil(length/7)
  const points=Array.from({length:count+1},(_,i)=>path.getPointAtLength(length*i/count))
  return {path,points}
 })
 let legs=[],frame=0
 const mix=(a,b,t)=>a+(b-a)*t
 const clamp=t=>Math.min(1,Math.max(0,t))
 function measure(){
  const unit=document.documentElement.clientWidth/1440
  const startSize=unit*(innerWidth<=600?1.56:1.01)
  const bankSize=Math.min(.63,Math.max(.155,unit*.51))
  const footerSize=Math.max(.145,unit*.27)
  legs=courses.map(({path,points})=>{
   const matrix=path.getScreenCTM()
   const x0=matrix.e+scrollX,y0=matrix.f+scrollY
   let length=0,previous
   const samples=points.map(p=>{
    const x=matrix.a*p.x+x0,y=matrix.d*p.y+y0
    if(previous)length+=Math.hypot(x-previous.x,y-previous.y)
    return previous={x,y,length}
   })
   return {samples,length}
  })
  // Reserve scroll distance for the two ends, even on tall screens. In
  // between, each bend passes through the middle of the viewport.
  const limit=document.documentElement.scrollHeight-innerHeight
  const launch=legs[0].samples[0].y*.8
  let start=0
  for(const [i,leg] of legs.entries()){
   const end=leg.samples.at(-1).y
   const camera=Math.min(innerHeight*.55,launch+(end-legs[0].samples.at(-1).y)*.5)
   const remaining=Math.max(0,1-(document.documentElement.scrollHeight-end)/(innerHeight*1.35))
   // Allow a little more sail where the channel opens across a narrow screen.
   const crossing=courses[i].path.ownerSVGElement.classList.contains('turnArt')
   leg.extra=crossing?Math.max(0,.245-bankSize):0
   leg.start=start
   leg.end=i===legs.length-1?limit:end-camera-(innerHeight-camera)*remaining**2
   leg.startSize=i===0?startSize:i===legs.length-1?footerSize:bankSize
   leg.endSize=i>=legs.length-2?footerSize:bankSize
   start=leg.end
  }
  paint()
 }
 function paint(){
  frame=0
  const y=preference.matches?0:scrollY
  const leg=legs.find(s=>s.end>=y)||legs.at(-1)
  const progress=clamp((y-leg.start)/(leg.end-leg.start))
  const target=leg.length*progress
  const points=leg.samples
  let l=0,r=points.length-1
  while(r-l>1){
   const m=(l+r)>>1
   if(points[m].length<target)l=m
   else r=m
  }
  const a=points[l],b=points[r],t=(target-a.length)/(b.length-a.length||1)
  let scale=mix(leg.startSize,leg.endSize,progress*progress*(3-2*progress))
  scale+=leg.extra*Math.sin(progress*Math.PI)**2
  if(leg===legs.at(-1))scale+=Math.max(0,.175-scale)*clamp((progress-.45)/.55)
  const x=mix(a.x,b.x,t),waterline=mix(a.y,b.y,t)
  boat.style.transform='translate3d('+x+'px,'+waterline+'px,0) scale('+scale+') translate(-90px,-157px)'
 }
 function onScroll(){
  if(!frame&&!preference.matches)frame=requestAnimationFrame(paint)
 }
 preference.addEventListener('change',paint)
 const observer=new ResizeObserver(measure)
 for(const {path} of courses)observer.observe(path.ownerSVGElement)
 observer.observe(document.querySelector('main'))
 // Footer disclosures change the scroll limit independently of the river artwork.
 observer.observe(document.querySelector('footer'))
 window.addEventListener('resize',measure)
 window.addEventListener('scroll',onScroll,{passive:true})
 measure()
 releaseRiver=()=>{
  cancelAnimationFrame(frame)
  observer.disconnect()
  window.removeEventListener('scroll',onScroll)
  window.removeEventListener('resize',measure)
  preference.removeEventListener('change',paint)
  releaseRiver=()=>{}
 }
}
