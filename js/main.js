// The enquiry form on the page sends its answers here (AWS Lambda function URL)
const ENQUIRY_URL='https://5qkhjtvfbe5qgarrln3viw3ma40afybk.lambda-url.ap-southeast-2.on.aws/';

/* ======================= SENSEI (original character) =======================
   Each body part is one path. It is drawn as: base (shadow tone) + mid band + lit tone
   (copies of the same path nudged toward the light, clipped to the part) + outline.
   Cast shadows = another part's path, nudged away from the light, clipped to the receiver.
   SHADOW skin hides the shading, so the hero becomes a rim-lit silhouette.          */
const COATL=[
 'M288 246 L252 236 C226 240 206 250 198 268 C192 300 200 360 210 410 C216 436 222 452 226 462 C212 572 190 700 160 822 C184 832 212 834 232 828 C238 714 248 598 262 474 C266 400 276 300 288 246 Z',
 'M288 246 L252 236 C226 240 206 250 198 268 C192 300 200 360 210 410 C216 436 222 452 226 462 C208 572 180 696 142 812 C168 826 200 830 226 826 C236 714 248 598 262 474 C266 400 276 300 288 246 Z',
 'M288 246 L252 236 C226 240 206 250 198 268 C192 300 200 360 210 410 C216 436 222 452 226 462 C214 574 196 704 170 828 C192 836 216 836 236 830 C240 716 250 598 262 474 C266 400 276 300 288 246 Z'];
const mirror=d=>d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,(m,x,y)=>`${600-x} ${y}`);
const COATR=COATL.map(mirror);
const loop=a=>[a[0],a[1],a[0],a[2],a[0]];
// [id, material, shadow offset (away from light: down-right), path, animation keyframes, dur, begin]
const PARTS=[
 ['legL','suit',[18,0],'M232 478 C219 560 219 640 223 712 C226 776 214 846 216 906 L262 908 C262 852 270 792 273 718 C281 640 292 580 302 522 L302 478 Z'],
 ['legR','suit',[24,0],'M368 478 C381 560 381 640 377 712 C374 776 386 846 384 906 L338 908 C338 852 330 792 327 718 C319 640 308 580 298 522 L298 478 Z'],
 ['kneeL','armor',[12,10],'M218 692 C228 680 270 680 278 692 L276 744 C266 755 230 755 220 744 Z'],
 ['kneeR','armor',[12,10],'M382 692 C372 680 330 680 322 692 L324 744 C334 755 370 755 380 744 Z'],
 ['bootL','leather',[16,6],'M210 858 L266 858 C268 892 272 922 282 944 C287 958 280 968 268 968 L198 968 C186 968 182 957 187 945 C196 920 204 890 210 858 Z'],
 ['bootR','leather',[20,6],'M390 858 L334 858 C332 892 328 922 318 944 C313 958 320 968 332 968 L402 968 C414 968 418 957 413 945 C404 920 396 890 390 858 Z'],
 ['torso','suit',[62,10],'M280 192 L320 192 L322 228 C340 228 354 230 364 236 C386 274 390 330 382 380 C376 420 372 444 370 470 L230 470 C228 444 224 420 218 380 C210 330 214 274 236 236 C246 230 260 228 278 228 Z'],
 ['coatL','coat',[22,6],COATL[0],loop(COATL),3.4,'0s'],
 ['coatR','coat',[40,8],COATR[0],loop(COATR),3.0,'-1.3s'],
 ['pouchL','suit',[8,8],'M232 470 L258 474 L256 506 L232 502 Z'],
 ['pouchR','suit',[10,8],'M342 474 L368 470 L368 502 L344 506 Z'],
 ['belt','leather',[30,8],'M222 446 Q300 460 378 446 L380 478 Q300 492 220 478 Z'],
 ['buckle','accent',[8,8],'M288 452 L312 452 L312 486 L288 486 Z'],
 ['collar','coat',[28,10],'M236 262 L228 206 L236 170 L266 186 L300 244 L334 186 L364 170 L372 206 L364 262 C340 252 318 250 300 252 C282 250 260 252 236 262 Z'],
 ['sleeveL','coat',[16,4],'M204 260 C226 254 248 264 248 284 C244 320 224 370 194 408 L150 400 C160 360 172 316 182 290 C186 274 194 264 204 260 Z'],
 ['farmL','coat',[14,2],'M150 398 L194 406 C190 440 186 478 186 512 L152 514 C148 478 146 438 150 398 Z'],
 ['cuffL','accent',[10,4],'M150 496 L188 494 L188 518 L150 520 Z'],
 ['tablet','dark',[10,6],'M112 530 L170 522 L182 636 L124 644 Z'],
 ['gloveL','leather',[12,8],'M152 516 C142 526 142 550 152 560 C162 568 182 566 188 554 C194 542 192 526 186 516 Z'],
 ['pad2','armor',[12,10],'M182 284 C198 296 228 300 250 292 L244 316 C226 324 194 320 180 308 Z'],
 ['pad1','armor',[14,12],'M192 258 C206 232 242 222 268 236 L262 268 L250 292 C228 300 198 296 182 284 C178 272 182 264 192 258 Z'],
 ['helmet','coat',[30,16],'M254 168 C250 128 270 96 300 94 C330 96 350 128 346 168 C344 186 336 198 324 206 L276 206 C264 198 256 186 254 168 Z'],
 ['mask','dark',[20,8],'M262 160 C282 168 318 168 338 160 C340 182 334 196 322 206 L278 206 C266 196 260 182 262 160 Z'],
 ['visor','glass',[18,6],'M246 136 L264 126 C286 120 314 120 336 126 L354 136 L356 146 L344 160 C326 166 274 166 256 160 L244 146 Z'],
 ['ear','armor',[8,6],'M338 164 C342 154 362 154 366 166 C370 180 364 194 352 196 C342 196 336 188 336 178 C336 172 336 168 338 164 Z'],
 ['ant','dark',[3,0],'M356 160 L382 98 L388 100 L363 163 Z'],
 ['mic','dark',[0,3],'M344 190 C338 204 324 212 306 214 L306 208 C320 206 332 200 338 188 Z'],
 ['uarmR','coat',[6,14],'M362 260 C380 248 424 252 494 258 C510 262 514 282 502 292 C470 296 432 298 394 300 C374 298 358 278 362 260 Z'],
 ['farmR','coat',[8,12],'M512 256 C470 226 422 198 396 182 L380 208 C406 224 454 254 494 288 C512 286 520 270 512 256 Z'],
 ['cuffR','accent',[6,6],'M396 182 L380 208 L390 215 L406 189 Z'],
 ['gloveR','leather',[12,10],'M388 176 C378 166 362 166 354 176 C348 188 352 206 364 212 C376 218 390 214 394 204 C398 192 396 182 388 176 Z'],
];
const CAST={legL:[['coatL',12,4],['kneeL',5,8],['belt',4,10]],legR:[['kneeR',5,8],['belt',4,10]],
 torso:[['collar',10,12],['coatL',10,4],['helmet',8,14]],coatL:[['belt',4,8],['pouchL',4,6],['collar',8,10]],
 coatR:[['belt',4,8],['pouchR',4,6],['collar',8,10],['uarmR',6,16]],collar:[['helmet',8,14]],sleeveL:[['pad2',6,12]],tablet:[['gloveL',8,8]]};
// extra art inserted right after a part (so parts drawn later overlap it)
const AFTER={
 torso:'<g class="emb" transform="translate(300 318)"><polygon points="0,-13 11,-6.5 11,6.5 0,13 -11,6.5 -11,-6.5"/><path d="M-6 -3 Q-3 -5 0 -3 V5 Q-3 3 -6 5 Z M6 -3 Q3 -5 0 -3 V5 Q3 3 6 5 Z"/></g>',
 tablet:'<g class="screen"><path class="bloom" fill="url(#scrG)" opacity=".7" d="M120 538 L164 532 L174 628 L130 634 Z"/><path fill="url(#scrG)" d="M120 538 L164 532 L174 628 L130 634 Z"/><path class="scrl" d="M128 552 L154 549 M129 564 L148 562 M131 584 L160 581 M132 596 L150 594 M134 612 L162 609"/></g>'};
const SPLINE='.45 0 .55 1;.45 0 .55 1;.45 0 .55 1;.45 0 .55 1';
function buildHero(svg){
 let defs='',body='';
 for(const [id,mat,v,d,anim,dur,begin] of PARTS){
  defs+=`<path id="pt-${id}" d="${d}">${anim?`<animate attributeName="d" dur="${dur}s" begin="${begin}" repeatCount="indefinite" calcMode="spline" keyTimes="0;.25;.5;.75;1" keySplines="${SPLINE}" values="${anim.join(';')}"/>`:''}</path><clipPath id="c-${id}"><use href="#pt-${id}"/></clipPath>`;
  const L=Math.hypot(v[0],v[1])||1,k=1+4/L,hx=(v[0]*k).toFixed(1),hy=(v[1]*k).toFixed(1);
  const cast=(CAST[id]||[]).map(([c,dx,dy])=>`<use href="#pt-${c}" class="s" transform="translate(${dx} ${dy})"/>`).join('');
  body+=`<g class="p m-${mat}"><use href="#pt-${id}" class="s"/><g class="sh" clip-path="url(#c-${id})"><use href="#pt-${id}" class="m" transform="translate(${-v[0]} ${-v[1]})"/><use href="#pt-${id}" class="h" transform="translate(${-hx} ${-hy})"/>${cast}</g><use href="#pt-${id}" class="ol"/></g>${AFTER[id]||''}`;
 }
 svg.innerHTML=`<defs>${defs}
  <filter id="rimS" x="-30%" y="-15%" width="160%" height="130%">
   <feOffset in="SourceAlpha" dx="3.5" dy="2.5" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="e1"/>
   <feOffset in="SourceAlpha" dx="-3.5" dy="2.5" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="e2"/>
   <feMerge result="edges"><feMergeNode in="e1"/><feMergeNode in="e2"/></feMerge><feGaussianBlur in="edges" stdDeviation=".9" result="eb"/>
   <feFlood flood-color="#ff6a4a" result="c1"/><feComposite in="c1" in2="eb" operator="in" result="rim"/>
   <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="dl"/><feGaussianBlur in="dl" stdDeviation="14" result="halo"/>
   <feFlood flood-color="#ff2a1f" flood-opacity=".8" result="c2"/><feComposite in="c2" in2="halo" operator="in" result="glow"/>
   <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/><feMergeNode in="rim"/></feMerge></filter>
  <filter id="rimL" x="-30%" y="-15%" width="160%" height="130%">
   <feOffset in="SourceAlpha" dx="-3.5" dy="1" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="eR"/>
   <feOffset in="SourceAlpha" dx="2.5" dy="1" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="eL"/>
   <feGaussianBlur in="eR" stdDeviation=".7" result="bR"/><feGaussianBlur in="eL" stdDeviation=".7" result="bL"/>
   <feFlood flood-color="#ff6a4f" result="cR"/><feComposite in="cR" in2="bR" operator="in" result="rimR"/>
   <feFlood flood-color="#ff6a4f" flood-opacity=".5" result="cL"/><feComposite in="cL" in2="bL" operator="in" result="rimLf"/>
   <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="dl"/><feGaussianBlur in="dl" stdDeviation="12" result="halo"/>
   <feFlood flood-color="#ff2a1f" flood-opacity=".5" result="c2"/><feComposite in="c2" in2="halo" operator="in" result="glow"/>
   <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/><feMergeNode in="rimR"/><feMergeNode in="rimLf"/></feMerge></filter>
  <filter id="rimP" x="-10%" y="-5%" width="120%" height="110%">
   <feOffset in="SourceAlpha" dx="-4" dy="1" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/>
   <feGaussianBlur in="e" stdDeviation=".7" result="eb"/><feFlood flood-color="#ff5a00" result="c"/><feComposite in="c" in2="eb" operator="in" result="rim"/>
   <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge></filter>
  <filter id="bloom" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>
  <radialGradient id="floorS"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".55"/><stop offset=".55" stop-color="#7a0a12" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="scrG" x1="0" y1="0" x2="0" y2="1"><stop class="a" offset="0"/><stop class="b" offset="1"/></linearGradient>
 </defs>
 <ellipse class="floor" cx="300" cy="968" rx="220" ry="24"/><ellipse class="ring" cx="300" cy="968" rx="160" ry="14"/>
 <g class="breathe">
  <g id="body">${body}</g>
  <g class="dl k"><path d="M300 97 V121 M262 128 C262 112 270 102 282 98 M338 128 C338 112 330 102 318 98"/><path d="M228 718 H268 M332 718 H372"/><rect x="293" y="459" width="14" height="20"/><circle cx="204" cy="264" r="2.5"/><circle cx="226" cy="254" r="2.5"/><circle cx="248" cy="250" r="2.5"/><path d="M414 266 C432 264 458 264 486 270 M196 330 C190 350 184 370 178 390 M226 560 C222 600 214 650 206 700 M244 600 C240 650 236 700 232 750 M372 560 C380 620 390 690 402 760"/></g>
  <g class="dl w"><path d="M280 184 L292 186 M280 192 L292 194 M308 186 L320 184 M308 194 L320 192 M288 201 H312"/><path d="M300 256 V444 M276 360 C290 366 310 366 324 360"/><path d="M232 482 L258 486 M342 486 L368 482"/><path d="M208 890 L266 894 M334 894 L392 890 M206 914 L270 918 M330 918 L394 914"/><path d="M156 530 L184 528 M154 542 L186 540 M362 184 L376 182 M358 194 L374 194 M360 204 L374 204"/></g>
  <g class="trim"><path d="M266 188 L300 242 L334 188"/><path d="M288 250 C276 300 266 400 262 474 M312 250 C324 300 334 400 338 474"/><path d="M261 490 C252 590 242 700 236 790 M339 490 C348 590 358 700 364 790"/><path d="M224 463 Q300 477 376 463"/><path d="M190 958 L280 958 M320 958 L410 958"/><path d="M186 288 C202 300 228 304 250 296"/></g>
  <g class="spec"><path d="M262 120 C268 104 282 96 296 95 L296 101 C284 103 272 110 268 122 Z"/><path d="M200 256 C214 238 238 232 260 238 L258 244 C238 240 218 246 206 260 Z"/>
   <g clip-path="url(#c-visor)"><path d="M258 142 L276 128 L268 160 L254 158 Z" opacity=".55"/><path d="M284 126 L292 125 L282 162 L275 162 Z" opacity=".4"/></g></g>
  <g clip-path="url(#c-visor)"><rect class="glint" x="-60" y="100" width="22" height="80" transform="skewX(-20)"><animate attributeName="x" values="-60;-60;460" keyTimes="0;.72;1" dur="4.2s" repeatCount="indefinite"/></rect></g>
  <g class="slitpulse"><path class="gl bloom" d="M252 144 C278 136 322 136 348 144" stroke-width="7"/><path class="gl" d="M252 144 C278 136 322 136 348 144"/></g>
  <circle class="glf led bloom" cx="386" cy="97" r="7" opacity=".8"/><circle class="glf led" cx="386" cy="97" r="4"/>
 </g>`;
}

/* ======================= UI ======================= */
const root=document.documentElement,app=document.getElementById('app'),heroWrap=document.getElementById('heroWrap'),heroSvg=document.getElementById('hero');
buildHero(heroSvg);
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(REDUCED)heroSvg.pauseAnimations();

// character style: SHADOW (silhouette) / LIT (full shading) / POSTER (two-tone yellow)
const SKINS=['shadow','lit','poster'];
function setSkin(s,flash){
 root.dataset.skin=s;
 document.querySelectorAll('#skins button').forEach(b=>b.classList.toggle('on',b.dataset.s===s));
 EMB.length=0;
 if(flash&&!REDUCED)heroWrap.animate([{filter:'brightness(3.5)'},{filter:'brightness(1)'}],{duration:500,easing:'ease-out'});
 if(flash)try{const u=new URL(location.href);u.searchParams.set('skin',s);history.replaceState(null,'',u)}catch(e){}
}

// featured carousel
const SLIDES=[
 {t:'ADMISSIONS<br>OPEN',p:'2027 batch · Class 10 & Class 12',b:'ENQUIRE',h:'#contact',art:'cap'},
 {t:'WEEKLY<br>BATTLE',p:'Test every Friday · 4:00–6:00 PM',b:'TIMETABLE',h:'#timetable',art:'target'},
 {t:'DOUBT<br>DOJO',p:'Saturday 10 AM–12 PM · one-to-one help',b:'BOOK A SLOT',h:'#contact',art:'q'}];
const ICON={cap:'<path d="M20 52 L100 20 L180 52 L100 84 Z"/><path d="M52 66 V100 Q100 126 148 100 V66"/><path d="M180 52 V96"/>',
 target:'<circle cx="100" cy="62" r="46"/><circle cx="100" cy="62" r="28"/><circle cx="100" cy="62" r="9"/><path d="M100 62 L168 6 M150 6 H168 V24"/>',
 q:'<path d="M40 22 H160 V92 H96 L62 118 V92 H40 Z"/><path d="M84 46 Q86 32 100 32 Q116 32 116 46 Q116 56 100 60 V70 M100 80 V82"/>'};
const feat=document.getElementById('feat'),dots=document.getElementById('dots');
feat.innerHTML=SLIDES.map((s,i)=>`<div class="slide${i?'':' on'}"><svg class="art" viewBox="0 0 300 226" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sg${i}" x1="0" y1="0" x2="1" y2="1"><stop class="g0" offset="0"/><stop class="g1" offset="1"/></linearGradient></defs><rect width="300" height="226" fill="url(#sg${i})"/><g class="ln">${Array.from({length:14},(_,k)=>`<path d="M${-40+k*30} 226 L${60+k*30} 0"/>`).join('')}</g><g class="ic" transform="translate(176 34) scale(.56)">${ICON[s.art]}</g><text class="ct" x="286" y="24" text-anchor="end" font-family="Rajdhani" font-weight="700" font-size="11" letter-spacing="3">0${i+1} / 03</text></svg><h3>${s.t}</h3><p>${s.p}</p><a class="btn-s" href="${s.h}">${s.b}</a></div>`).join('');
dots.innerHTML=SLIDES.map((_,i)=>`<i class="${i?'':'on'}"><b></b></i>`).join('');
let cur=0,timer;const sl=[...feat.children],dt=[...dots.children];
function go(n){sl[cur].classList.remove('on');dt[cur].classList.remove('on');cur=(n+SLIDES.length)%SLIDES.length;sl[cur].classList.add('on');void dt[cur].offsetWidth;dt[cur].classList.add('on');clearTimeout(timer);timer=setTimeout(()=>go(cur+1),4500)}
timer=setTimeout(()=>go(1),4500);dt.forEach((d,i)=>d.onclick=()=>go(i));

// today's classes (from the real timetable)
const TT={1:[['4–5 PM','Class 10 · Maths'],['5–6 PM','Class 12 · Physics']],2:[['4–5 PM','Class 10 · Science']],3:[['4–5 PM','Class 12 · Chemistry']],5:[['4–6 PM','All · Weekly Test']],6:[['10–12 AM','Class 12 · Doubts']]};
const DAYS=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
(function(){const d=new Date().getDay();let html;
 if(TT[d])html=`<div class="lbl"><span class="live"></span>Today · ${DAYS[d]}</div><h4>${TT[d].length} CLASS${TT[d].length>1?'ES':''} TODAY</h4>`+TT[d].map(c=>`<div class="cls"><time>${c[0]}</time>${c[1]}</div>`).join('');
 else{let n=d;do{n=(n+1)%7}while(!TT[n]);html=`<div class="lbl"><span class="live off"></span>Today · ${DAYS[d]}</div><h4>NO CLASSES · REVISE!</h4><div class="cls"><time>${DAYS[n].slice(0,3)} ${TT[n][0][0]}</time>Next: ${TT[n][0][1]}</div>`}
 document.getElementById('today').innerHTML=html})();

// batch selector
const BATCH=['CLASS 10 FOUNDATION','CLASS 12 SCIENCE','WEEKEND DOUBT CLASSES'];let bi=0;const bName=document.getElementById('bName');
document.getElementById('bPrev').onclick=()=>{bi=(bi+2)%3;bName.textContent=BATCH[bi]};
document.getElementById('bNext').onclick=()=>{bi=(bi+1)%3;bName.textContent=BATCH[bi]};

// ticker
const TK=['ADMISSIONS OPEN FOR 2027','WEEKLY TEST EVERY <em>FRIDAY 4 PM</em>','DOUBT CLASSES <em>SATURDAY 10 AM</em>','CLASS 10 FOUNDATION · CLASS 12 SCIENCE','MATHS · SCIENCE · PHYSICS · CHEMISTRY · ENGLISH','HOSTED ON <em>AWS AMPLIFY</em>'];
document.getElementById('track').innerHTML=TK.map(s=>`<span>◆ ${s}</span>`).join('').repeat(2);

/* ======================= background ======================= */
const bg=document.getElementById('bg'),fx=document.getElementById('fx'),bx=bg.getContext('2d'),fxx=fx.getContext('2d');let W,H,DPR;
function size(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;for(const c of[bg,fx]){c.width=W*DPR;c.height=H*DPR}HT=null}
let HT=null,rzT;size();addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(size,120)});
let mx=0,my=0,px=0,py=0;addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1});
const rnd=(a,b)=>a+Math.random()*(b-a),EMB=[];
// red sci-fi tunnel (SHADOW + LIT)
function tunnel(t){
 const vx=W*.5-px*26,vy=H*.40-py*14,R=Math.hypot(W,H);
 let g=bx.createRadialGradient(vx,vy,0,vx,vy,R*.62);
 g.addColorStop(0,'#ffe0c8');g.addColorStop(.035,'#ff6a45');g.addColorStop(.12,'#d8141f');g.addColorStop(.32,'#5c0610');g.addColorStop(.62,'#1a0206');g.addColorStop(1,'#050002');
 bx.globalCompositeOperation='source-over';bx.fillStyle=g;bx.fillRect(0,0,W,H);
 bx.globalCompositeOperation='lighter';
 g=bx.createLinearGradient(vx-W*.14,0,vx+W*.14,0);g.addColorStop(0,'rgba(255,40,30,0)');g.addColorStop(.5,'rgba(255,110,80,.16)');g.addColorStop(1,'rgba(255,40,30,0)');bx.fillStyle=g;bx.fillRect(vx-W*.14,0,W*.28,H);
 const N=22;bx.lineJoin='round';
 for(let i=0;i<N;i++){const z=((i/N)+t*.04)%1,s=.03+Math.pow(z,2.5)*2.3,aw=W*.31*s,top=vy-H*.56*s,bot=vy+H*.36*s,mid=top+aw*.85,a=Math.min(1,z*2.4)*Math.pow(1-z,.7);
  bx.beginPath();bx.moveTo(vx-aw,bot);bx.lineTo(vx-aw,mid);bx.quadraticCurveTo(vx-aw,top,vx,top);bx.quadraticCurveTo(vx+aw,top,vx+aw,mid);bx.lineTo(vx+aw,bot);
  bx.strokeStyle=`rgba(255,${70+z*100|0},${55+z*60|0},${(a*.42).toFixed(3)})`;bx.lineWidth=.6+z*10;bx.stroke();
  bx.beginPath();for(const sd of[-1,1]){bx.moveTo(vx+sd*aw*1.02,bot);bx.lineTo(vx+sd*aw*1.02,mid)}bx.strokeStyle=`rgba(255,80,60,${(a*.12).toFixed(3)})`;bx.lineWidth=2+z*26;bx.stroke()}
 for(let k=0;k<8;k++){const sd=k%2?1:-1,o=(k>>1)*.085,x0=vx+sd*W*(.6+o),y0=H*(1.03+o*.3),cx=vx+sd*W*(.07+o*.55),cy=H*(.82-o*.22),x1=vx+sd*W*.01,y1=vy+H*.06;
  bx.beginPath();bx.moveTo(x0,y0);bx.quadraticCurveTo(cx,cy,x1,y1);bx.strokeStyle='rgba(255,70,50,.16)';bx.lineWidth=1.5+k*.5;bx.stroke();
  bx.setLineDash([70,1000]);bx.lineDashOffset=-((t*560+k*190)%1070);bx.strokeStyle='rgba(255,190,160,.85)';bx.lineWidth=2.6;bx.shadowColor='#ff3b2f';bx.shadowBlur=16;bx.stroke();bx.setLineDash([]);bx.shadowBlur=0}
 for(let i=0;i<2;i++){const fxp=vx+Math.sin(t*.13+i*2)*W*.18,fyp=vy+H*(.18+i*.12);g=bx.createRadialGradient(fxp,fyp,0,fxp,fyp,W*.3);g.addColorStop(0,'rgba(255,60,40,.10)');g.addColorStop(1,'rgba(255,60,40,0)');bx.fillStyle=g;bx.fillRect(0,0,W,H)}
 bx.globalCompositeOperation='source-over';
 g=bx.createLinearGradient(0,vy+H*.2,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');bx.fillStyle=g;bx.fillRect(0,0,W,H);
 g=bx.createRadialGradient(W*.5,H*.95,0,W*.5,H*.95,W*.25);g.addColorStop(0,'rgba(255,70,50,.28)');g.addColorStop(1,'rgba(255,70,50,0)');bx.fillStyle=g;bx.fillRect(0,0,W,H)}
// yellow poster (POSTER)
let GB=[],gT=-9;
function halftone(c,x0,y0,w,h,sx,sy){c.beginPath();for(let y=0;y<h;y+=13)for(let x=0;x<w;x+=13){const f=(1-x/w)*(1-y/h);if(f<.06)continue;const X=x0+sx*x,Y=y0+sy*y;c.moveTo(X+f*4.4,Y);c.arc(X,Y,f*4.4,0,7)}c.fill()}
// the halftone corners never move, so draw them once per size and reuse the picture every frame
function halftoneLayer(){const c=document.createElement('canvas');c.width=W*DPR;c.height=H*DPR;const g=c.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='rgba(0,0,0,.15)';halftone(g,W-16,76,W*.26,H*.4,-1,1);halftone(g,16,H-56,W*.22,H*.35,1,-1);return c}
function poster(t){
 bx.clearRect(0,0,W,H);
 const burst=Math.sin(t*1.3)>.9||Math.sin(t*.7+1)>.96;
 if(gT<0||(burst&&t-gT>.07)){gT=t;const cx=W*.5,cy=H*.5,a=-62*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a);
  GB=Array.from({length:30},()=>{const s=rnd(-1,1)*Math.max(W,H)*.7,o=rnd(-1,1)*rnd(0,48);return{x:cx+dx*s-dy*o,y:cy+dy*s+dx*o,w:rnd(6,56),h:rnd(3,12),c:Math.random()<.5?'#fff':Math.random()<.65?'#111':'#ff7a00',a:rnd(.5,1)}})}
 for(const b of GB){bx.globalAlpha=b.a;bx.fillStyle=b.c;bx.fillRect(b.x-px*14,b.y-py*8,b.w,b.h)}
 bx.globalAlpha=1;HT||(HT=halftoneLayer());bx.drawImage(HT,0,0,W,H)}
function embers(t,poster){
 fxx.clearRect(0,0,W,H);
 if(EMB.length<(poster?40:90))EMB.push({x:rnd(0,W),y:H+10,vx:rnd(-.3,.3),vy:-rnd(.4,1.6),s:rnd(1,3.2),l:0,m:rnd(200,520),ph:rnd(0,6)});
 for(const e of EMB){e.l++;e.x+=e.vx+Math.sin(t*1.3+e.ph)*.35;e.y+=e.vy;const a=Math.sin(Math.PI*e.l/e.m);
  if(poster){fxx.fillStyle=`rgba(0,0,0,${(a*.5).toFixed(3)})`;fxx.fillRect(e.x,e.y,e.s*2,e.s*2)}
  else{fxx.fillStyle=`rgba(255,${120+e.s*30|0},90,${(a*.8).toFixed(3)})`;fxx.shadowColor='#ff3b2f';fxx.shadowBlur=8;fxx.beginPath();fxx.arc(e.x,e.y,e.s,0,7);fxx.fill();fxx.shadowBlur=0}}
 for(let i=EMB.length-1;i>=0;i--)if(EMB[i].l>EMB[i].m)EMB.splice(i,1)}
function frame(ts){
 const t=REDUCED?0:ts/1000,isPoster=root.dataset.skin==='poster';
 px+=(mx-px)*.05;py+=(my-py)*.05;
 if(heroOn){heroWrap.style.translate=`${(-px*10).toFixed(2)}px ${(-py*6).toFixed(2)}px`;
  bx.setTransform(DPR,0,0,DPR,0,0);fxx.setTransform(DPR,0,0,DPR,0,0);
  isPoster?poster(t):tunnel(t);
  if(!REDUCED)embers(t,isPoster)}
 if(sysOn)sysUpdate(ts);
 requestAnimationFrame(frame)}

setSkin('poster',false);
requestAnimationFrame(frame);

/* =================== scrolling website =================== */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,eout=k=>1-Math.pow(1-k,3);

// --- 02: the glitch cube. 4 stacked 3D cubes: solid body + cyan / magenta / purple line layers ---
const RR='M15 5 H85 Q95 5 95 15 V85 Q95 95 85 95 H15 Q5 95 5 85 V15 Q5 5 15 5 Z';
const FACES={front:`<path pathLength="1" d="${RR}"/><path pathLength="1" d="M27 58 L50 35 L73 58"/><path pathLength="1" d="M27 78 L50 55 L73 78"/>`,
 right:`<path pathLength="1" d="${RR}"/><path pathLength="1" d="M24 19 H76 Q81 19 81 24 V76 Q81 81 76 81 H24 Q19 81 19 76 V24 Q19 19 24 19 Z"/>`,
 top:`<path pathLength="1" d="${RR}"/><path pathLength="1" d="M31 22 H69 Q78 22 78 31 V69 Q78 78 69 78 H31 Q22 78 22 69 V31 Q22 22 31 22 Z"/>`,
 back:`<path pathLength="1" d="${RR}"/>`,left:`<path pathLength="1" d="${RR}"/>`,bottom:`<path pathLength="1" d="${RR}"/>`};
const stage=document.getElementById('stage'),sys=document.getElementById('about'),cws=[...stage.querySelectorAll('.cw')];
cws.forEach(cw=>{const body=cw.dataset.l==='b';
 cw.innerHTML=`<div class="cube">${Object.keys(FACES).map(f=>`<div class="face f-${f}">${body?(f==='right'?'<div class="scr"><span id="scrTxt">MATHS</span></div>':f==='front'?'<svg class="bsym" viewBox="0 0 100 100"><path d="M27 58 L50 35 L73 58 M27 78 L50 55 L73 78"/></svg>':''):`<svg viewBox="0 0 100 100">${FACES[f]}</svg>`}</div>`).join('')}</div>`});
const scrTxt=document.getElementById('scrTxt'),cards=[...document.querySelectorAll('.pw')],syncPct=document.getElementById('syncPct'),syncBar=document.getElementById('syncBar'),wsvg=document.getElementById('wires');
let wires=[],wdots=[];
function layoutWires(){
 if(getComputedStyle(wsvg).display==='none'){wsvg.innerHTML='';wires=[];wdots=[];return}
 const pinW=wsvg.parentElement.offsetWidth,cx=stage.offsetLeft,cy=stage.offsetTop,s=stage.offsetWidth/2;let h='';
 cards.forEach(c=>{const L=c.offsetLeft+c.offsetWidth/2<pinW/2,x1=L?c.offsetLeft+c.offsetWidth:c.offsetLeft,y1=c.offsetTop+c.offsetHeight/2,
  tx=cx+(L?-1:1)*s*.5,ty=cy+(y1<cy?-1:1)*s*.22,x2=x1+(L?44:-44);
  h+=`<path pathLength="1" d="M${tx.toFixed(1)} ${ty.toFixed(1)} L${x2.toFixed(1)} ${y1.toFixed(1)} H${x1.toFixed(1)}"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.5"/>`});
 wsvg.innerHTML=h;wires=[...wsvg.querySelectorAll('path')];wdots=[...wsvg.querySelectorAll('circle')]}
const OFF={b:[0,0],p:[-3,6],m:[5,3],c:[-4,-4]},FROM={b:[0,0],p:[-90,160],m:[190,70],c:[-180,-80]};
const SUBJ=['MATHS','SCIENCE','PHYSICS','CHEMISTRY','ENGLISH'];let si=0;
setInterval(()=>{if(sysOn&&stage.classList.contains('online')){si=(si+1)%SUBJ.length;scrTxt.textContent=SUBJ[si]}},1200);
function sysUpdate(ts){
 const r=sys.getBoundingClientRect(),p=REDUCED?1:GS?CUBE.p:clamp(-r.top/Math.max(1,r.height-innerHeight));
 const a=ease(clamp(p/.42)),g=1-eout(clamp((p-.03)/.42)),d=clamp(p/.3),e=Math.sin(clamp((p-.47)/.15)*Math.PI),on=p>.44;
 const s=stage.offsetWidth/2,st=stage.style;
 st.setProperty('--rx',(lerp(64,-35.264,a)-py*7*a).toFixed(2)+'deg');
 st.setProperty('--ry',(lerp(-405,-45,a)+px*10*a).toFixed(2)+'deg');
 st.setProperty('--sc',lerp(.3,1,a).toFixed(3));
 st.setProperty('--d',d.toFixed(3));
 st.setProperty('--ex',(e*s*.26).toFixed(1)+'px');
 st.setProperty('--bo',clamp((p-.1)/.28).toFixed(3));
 st.setProperty('--fy',(on&&!REDUCED?Math.sin(ts/650)*7:0).toFixed(1)+'px');
 const j=e*14;
 cws.forEach((w,i)=>{const L=w.dataset.l,[x0,y0]=FROM[L],[x1,y1]=OFF[L],jx=L==='b'?0:Math.sin(ts/27+i*2.3)*j,jy=L==='b'?0:Math.cos(ts/33+i)*j*.6;
  w.style.transform=`translate(${(lerp(x1,x0,g)+jx).toFixed(1)}px,${(lerp(y1,y0,g)+jy).toFixed(1)}px)`});
 stage.classList.toggle('online',on);
 cards.forEach((c,i)=>c.classList.toggle('on',p>.59+i*.07));
 wires.forEach((w,i)=>{const k=clamp((p-(.54+i*.07))/.06);w.style.strokeDashoffset=(1-k).toFixed(3);wdots[i].style.opacity=k>0?1:0});
 const pct=Math.round(clamp(p/.86)*100);syncPct.textContent=pct<100?pct+'%':'ONLINE';syncBar.style.width=pct+'%'}

// --- 04: timetable board + live countdown to the next class ---
const DAYN=['SUN','MON','TUE','WED','THU','FRI','SAT'];
const SLOTS=[{d:1,h:16,e:17,t:'4–5 PM',w:'Class 10',s:'Maths'},{d:1,h:17,e:18,t:'5–6 PM',w:'Class 12',s:'Physics'},{d:2,h:16,e:17,t:'4–5 PM',w:'Class 10',s:'Science'},{d:3,h:16,e:17,t:'4–5 PM',w:'Class 12',s:'Chemistry'},{d:5,h:16,e:18,t:'4–6 PM',w:'All batches',s:'Weekly test',test:1},{d:6,h:10,e:12,t:'10 AM–12 PM',w:'Class 12',s:'Doubt session'}];
const todayN=new Date().getDay();
document.getElementById('board').innerHTML=[1,2,3,4,5,6].map((d,i)=>{const ss=SLOTS.filter(x=>x.d===d);
 return `<div class="day${d===todayN?' is-today':''}" data-rv="fade" style="--i:${i}"><div class="dh">${DAYN[d]}${d===todayN?'<small>TODAY</small>':''}</div>${ss.length?ss.map(x=>`<div class="slot panel cut${x.test?' test':''}"><time>${x.t}</time><b>${x.s}</b><span>${x.w}</span></div>`).join(''):'<div class="slot panel cut rest"><time>OFF</time><b>No classes</b><span>Revision day</span></div>'}</div>`}).join('');
const nxLbl=document.getElementById('nxLbl'),nxWhat=document.getElementById('nxWhat'),nxCd=document.getElementById('nxCd');
function nextMission(now){let best=null;for(const x of SLOTS)for(let w=0;w<2;w++){const st=new Date(now);st.setHours(x.h,0,0,0);st.setDate(st.getDate()+(x.d-now.getDay()+7)%7+w*7);const en=new Date(st);en.setHours(x.e,0,0,0);if(en<=now)continue;if(!best||st<best.st)best={x,st,en};break}return best}
function tickNext(){const now=new Date(),n=nextMission(now);if(!n)return;const live=n.st<=now,s=Math.max(0,Math.floor(((live?n.en:n.st)-now)/1000));
 const dd=Math.floor(s/86400),hh=Math.floor(s%86400/3600),mm=Math.floor(s%3600/60),sc=s%60;
 nxLbl.textContent=live?'● Live now':'Next mission';nxWhat.textContent=`${DAYN[n.x.d]} ${n.x.t} · ${n.x.w} · ${n.x.s}`;
 nxCd.textContent=(live?'ENDS IN ':'STARTS IN ')+(dd?dd+'D ':'')+[hh,mm,sc].map(v=>String(v).padStart(2,'0')).join(':')}
tickNext();setInterval(tickNext,1000);

// --- 06: quest line geometry (the line fills as you scroll, see the motion section) ---
const quest=document.getElementById('quest'),qsvg=quest.querySelector('.qpath'),qsteps=[...quest.querySelectorAll('.step')],qbg=qsvg.querySelector('.bgl'),qfg=[...qsvg.querySelectorAll('.fg')];
function layoutQuest(){if(getComputedStyle(qsvg).display==='none')return;
 const ns=qsteps.map(st=>{const n=st.querySelector('.sn');return{x:st.offsetLeft+n.offsetLeft,y:st.offsetTop+n.offsetTop+n.offsetHeight/2,w:n.offsetWidth}});
 const seg=ns.slice(0,-1).map((a,i)=>`M${a.x+a.w+10} ${a.y} H${ns[i+1].x-10}`);qbg.setAttribute('d',seg.join(' '));qfg.forEach((p,i)=>p.setAttribute('d',seg[i]))}

// --- fixed top bar, active nav link, pause what is off screen ---
const topbar=document.getElementById('top'),xpbar=document.getElementById('xpbar');
const navA=[...document.querySelectorAll('.tabs a')],tabsEl=document.querySelector('#top .tabs');
function tabsMask(){tabsEl.classList.toggle('ovf',tabsEl.scrollWidth>tabsEl.clientWidth+1&&tabsEl.scrollLeft+tabsEl.clientWidth<tabsEl.scrollWidth-2)}
tabsEl.addEventListener('scroll',tabsMask,{passive:true});
const spyIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const id=e.target.id==='app'?'home':e.target.id;navA.forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('on',on);if(on&&tabsEl.scrollWidth>tabsEl.clientWidth+1)tabsEl.scrollTo({left:a.offsetLeft-(tabsEl.clientWidth-a.offsetWidth)/2,behavior:'smooth'})})}),{rootMargin:'-45% 0px -50% 0px'});
[app,...document.querySelectorAll('#site>section')].forEach(x=>spyIO.observe(x));
let heroOn=true,sysOn=false;const dock=document.getElementById('dock');
const visIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.target===app){heroOn=e.isIntersecting;dock.classList.toggle('show',!heroOn);if(!REDUCED)heroSvg[heroOn?'unpauseAnimations':'pauseAnimations']()}else sysOn=e.isIntersecting}));
visIO.observe(app);visIO.observe(sys);
document.getElementById('rgrid').innerHTML=Array.from({length:16},(_,i)=>`<path d="M${i*40} 0 V400"/>`).join('')+Array.from({length:11},(_,i)=>`<path d="M0 ${i*40} H600"/>`).join('');
function relayout(){layoutWires();layoutQuest();tabsMask()}
let rlT;addEventListener('resize',()=>{clearTimeout(rlT);rlT=setTimeout(relayout,150)});relayout();

/* =================== motion: GSAP 3 (ScrollTrigger, ScrollSmoother, SplitText, ScrambleText, ScrollTo) ===================
   Boot screen -> lobby intro -> everything below follows the scroll. With "reduce motion" switched on, none of it runs. */
const GS=!!window.gsap&&!REDUCED,CUBE={p:0},FINE=matchMedia('(pointer:fine)').matches,boot=document.getElementById('boot'),
 GL='!<>-_\\/[]{}=+*^?#ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
let smoother=null,booted=false;
const lockScroll=on=>{smoother&&smoother.paused(on);root.classList.toggle('lock',on&&!smoother)};
// the scroll position where `el` sits at `pos` (pins and smooth scrolling included)
function posOf(el,pos){const st=ScrollTrigger.create({trigger:el,start:pos}),y=st.start;st.kill();return y}

if(GS){
 gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText,ScrollToPlugin,ScrambleTextPlugin);
 ScrollTrigger.config({ignoreMobileResize:true});   // phone address bar showing/hiding no longer re-measures the whole page
 root.classList.add('gs');FINE&&root.classList.add('fine');
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 scrollTo(0,0);
 gsap.set(heroWrap,{xPercent:-50,x:0});gsap.set('#tag',{xPercent:-50,x:0});
 gsap.set(xpbar,{scaleX:0,transformOrigin:'0% 50%'});
 document.querySelectorAll('.band .trk').forEach(t=>t.innerHTML+=t.innerHTML);   // two equal halves = seamless loop
 document.querySelectorAll('.shead .lbl,.sys-head .lbl').forEach(l=>l.dataset.t=l.textContent);
 gsap.matchMedia().add({fine:'(pointer:fine)',phone:'(max-width:760px)',narrow:'(max-width:980px)',tall:'(min-height:600px)'},ctx=>scrollMotion(ctx.conditions));
 runBoot();
 FINE&&pointerFX();
 document.addEventListener('click',onAnchor);
 document.querySelectorAll('.faq details').forEach(d=>d.addEventListener('toggle',()=>ScrollTrigger.refresh()));
}else{
 boot.remove();root.classList.add('ready');window.__ready=true;
 qsteps.forEach(s=>s.classList.add('lit'));qfg.forEach(p=>p.style.strokeDashoffset=0);
 const onS=()=>{const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;topbar.classList.toggle('solid',y>30);xpbar.style.setProperty('--sp',(max>0?y/max:0).toFixed(4))};
 addEventListener('scroll',onS,{passive:true});onS();
}
document.fonts.ready.then(()=>{relayout();GS&&ScrollTrigger.refresh()});

// boot screen: letters rise, the loading counter runs to 100, a yellow wipe, then the screen lifts off the lobby
function runBoot(){
 let fast=false;try{fast=sessionStorage.getItem('ascBoot')==='1';sessionStorage.setItem('ascBoot','1')}catch(e){}
 const s=fast?.45:1,pct=document.getElementById('btPct'),C={v:0},sw=SplitText.create(boot.querySelector('.bt-word'),{type:'chars',charsClass:'bc',mask:'chars'});
 lockScroll(true);
 gsap.timeline({defaults:{ease:'power3.out'}})
  .from(sw.chars,{yPercent:110,duration:.7*s,stagger:.05*s,ease:'power4.out'})
  .from('.bt-sub',{opacity:0,letterSpacing:'1.4em',duration:.9*s},.1*s)
  .to(C,{v:100,duration:1.1*s,ease:'power2.inOut',onUpdate:()=>{pct.textContent=String(Math.round(C.v)).padStart(3,'0')}},.2*s)
  .to('.bt-bar i',{scaleX:1,duration:1.1*s,ease:'power2.inOut'},.2*s)
  .to(sw.chars,{yPercent:-110,duration:.4*s,stagger:.03*s,ease:'power3.in'},1.35*s)
  .to('.bt-sub,.bt-bar,.bt-row',{opacity:0,duration:.3*s},1.35*s)
  .to('.bt-wipe',{scaleY:1,duration:.5*s,ease:'power3.inOut'},1.45*s)
  .add(heroIntro)
  .to(boot,{yPercent:-100,duration:.85*s,ease:'power4.inOut'})
  .add(()=>{boot.remove();booted=true;lockScroll(false)});
}

// lobby intro: Sensei rises out of a flash, the panels slide in, the title decodes
function heroIntro(){
 const lw=SplitText.create('#top .word',{type:'chars'}),
  tl=gsap.timeline({defaults:{ease:'power3.out',duration:.9},onComplete:()=>{lw.revert();window.__ready=true}});
 tl.fromTo(heroWrap,{opacity:0,yPercent:8,clipPath:'inset(100% -40% 0% -40%)',filter:'brightness(4)'},{opacity:1,yPercent:0,clipPath:'inset(0% -40% 0% -40%)',filter:'brightness(2)',duration:.85},.05)
  .to(heroWrap,{keyframes:[{filter:'brightness(0.4)',duration:.07,ease:'none'},{filter:'brightness(1.6)',duration:.09,ease:'none'},{filter:'brightness(1)',duration:.35,ease:'none'}]})
  .set(heroWrap,{clearProps:'clipPath,filter'})
  .from('#poster .vt',{opacity:0,duration:1.2,stagger:.15},0)
  .from('#poster .seam',{width:0,duration:1.1,ease:'expo.inOut',clearProps:'width'},0)
  .fromTo(topbar,{opacity:0,yPercent:-100},{opacity:1,yPercent:0,duration:.7},.15)
  .from(lw.chars,{yPercent:90,opacity:0,stagger:.045,duration:.5},.3)
  .fromTo('#left',{opacity:0},{opacity:1,duration:.3},.3)
  .from('#left>*',{x:-80,opacity:0,stagger:.07,clearProps:'transform,opacity'},.3)
  .fromTo('#right',{opacity:0},{opacity:1,duration:.3},.4)
  .from('#right .profile',{x:80,opacity:0,clearProps:'transform,opacity'},.4)
  .from('#right .menu a',{x:90,stagger:.06,clearProps:'transform'},.45)
  .fromTo('#tag',{opacity:0,yPercent:-70},{opacity:1,yPercent:0},.5)
  .to('#tag b',{duration:1,scrambleText:{text:'SENSEI',chars:'XO<>/#01',speed:.5}},.5)
  .fromTo('#ticker',{opacity:0,yPercent:100},{opacity:1,yPercent:0,duration:.7},.55)
  .fromTo('#cta',{opacity:0,y:50},{opacity:1,y:0},.6)
  .fromTo('#server,#scrollcue',{opacity:0,yPercent:70},{opacity:1,yPercent:0,stagger:.08},.75);
 return tl;
}

// everything that follows the scroll. gsap.matchMedia rebuilds it when the layout changes (phone / tablet / desktop).
// Triggers are created in page order so that the pinned sections push the ones below them correctly.
function scrollMotion(c){
 const m=c.phone?.45:1,S=id=>document.getElementById(id);
 let boost,calm;
 if(c.fine)smoother=ScrollSmoother.create({wrapper:'#smooth-wrapper',content:'#smooth-content',smooth:1.25,effects:false});
 root.classList.toggle('smooth',!!smoother);
 booted||lockScroll(true);
 const scr=(trigger,start='top bottom',end='top 45%',scrub=1)=>({trigger,start,end,scrub});
 const play=(trigger,start='top 88%')=>({trigger,start,toggleActions:'play none none reverse'});
 // section titles: letters rise out of a mask, the label decodes, the text lines slide up, then an RGB glitch flash
 const head=hd=>{
  const h=hd.querySelector('.gh'),lbl=hd.querySelector('.lbl'),sub=hd.querySelector('.sub'),nx=hd.querySelector('.next'),hint=hd.querySelector('.hhint'),
   sp=SplitText.create(h,{type:'words,chars',wordsClass:'gw',mask:'words'}),
   tl=gsap.timeline({scrollTrigger:{trigger:hd,start:'top 82%',toggleActions:'play none none none'}});
  tl.from(sp.chars,{yPercent:118,rotation:8,duration:.85,ease:'power4.out',stagger:.03})
   .call(()=>{hd.classList.remove('in');void hd.offsetWidth;hd.classList.add('in')},null,.45);
  lbl&&tl.to(lbl,{duration:.9,scrambleText:{text:lbl.dataset.t,chars:'01<>/#*+',speed:.7}},0);
  nx&&tl.from(nx,{y:30,opacity:0,duration:.7,ease:'power3.out'},.35);
  hint&&tl.from(hint,{x:-30,opacity:0,duration:.6,ease:'power3.out'},.6);
  sub&&SplitText.create(sub,{type:'lines',mask:'lines',autoSplit:true,onSplit:s=>gsap.from(s.lines,{yPercent:100,opacity:0,duration:.8,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:sub,start:'top 92%',toggleActions:'play none none none'}})});
 };
 // big outline words behind each section drift sideways
 const drift=w=>{const r=w.classList.contains('rev');gsap.fromTo(w,{x:()=>innerWidth*(r?-.3:.14)},{x:()=>innerWidth*(r?.06:-.22),ease:'none',scrollTrigger:{trigger:w.parentElement,start:'top bottom',end:'bottom top',scrub:1,invalidateOnRefresh:true}})};
 const sec=id=>{const s=S(id);head(s.querySelector('.shead'));const w=s.querySelector('.bgw');w&&!s.classList.contains('is-h')&&drift(w);return s};

 // 01 lobby exit: panels slide away, Sensei zooms and sinks, the screen fades to dark
 gsap.timeline({scrollTrigger:{trigger:app,start:'top top',end:'bottom top',scrub:.6,invalidateOnRefresh:true}})
  .fromTo(app,{'--ex':0},{'--ex':1,ease:'none',duration:1},0)
  .to('#left',{xPercent:-135,ease:'power2.out',duration:.67},0)
  .to('#right,#cta',{xPercent:135,ease:'power2.out',duration:.67},0)
  .to('#server',{x:-480,ease:'power2.out',duration:.67},0)
  .to('#scrollcue',{x:-120,ease:'power2.out',duration:.67},0)
  .to('#tag',{y:-200,scale:1.25,ease:'none',duration:1},0)
  .to(heroWrap,{y:()=>innerHeight*.2,scale:1.14,ease:'none',duration:1},0);

 // 02 the cube: the stage pins while the scroll builds the cube (sysUpdate reads CUBE.p)
 head(sys.querySelector('.sys-head'));
 gsap.to(CUBE,{p:1,ease:'none',scrollTrigger:{trigger:sys,start:'top top',end:'bottom bottom',pin:sys.querySelector('.pin'),pinSpacing:false,scrub:.9}});

 // bands: endless marquees (their speed and direction follow the scroll, see the end)
 const marq=gsap.utils.toArray('.band .trk').map(t=>{const k=t.parentElement.classList.contains('k'),tw=gsap.fromTo(t,{xPercent:k?-50:0},{xPercent:k?0:-50,duration:k?42:34,ease:'none',repeat:-1});tw.totalTime(tw.duration()*40);return tw});
 const skew=gsap.quickTo('.band .trk','skewX',{duration:.4,ease:'power3'}),TSP={v:1},applyTS=()=>marq.forEach(t=>t.timeScale(TSP.v));

 // 03 courses: on tall enough screens the section pins and the mode cards scroll sideways like a level select
 const cs=S('courses'),hz=cs.querySelector('.hz'),cards=gsap.utils.toArray('#courses .mode'),hNum=S('hNum');let ht=null;
 if(c.tall)cs.classList.add('is-h');
 sec('courses');
 if(c.tall){
  const dist=()=>Math.max(1,hz.scrollWidth-innerWidth),pinST={trigger:cs,start:'top top',end:()=>'+='+dist(),scrub:.8,invalidateOnRefresh:true};
  ht=gsap.to(hz,{x:()=>-dist(),ease:'none',scrollTrigger:{...pinST,pin:true,anticipatePin:1}});
  gsap.fromTo('#hBar',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{...pinST,onUpdate:s=>{hNum.textContent='0'+Math.min(3,1+Math.floor(s.progress*3))}}});
  gsap.fromTo(cs.querySelector('.bgw'),{x:()=>innerWidth*.08},{x:()=>-innerWidth*.5,ease:'none',scrollTrigger:{...pinST}});
  cards.forEach(cd=>{
   gsap.from(cd,{rotationY:-40,opacity:.15,scale:.9,transformPerspective:1100,transformOrigin:'0% 50%',ease:'none',scrollTrigger:{trigger:cd,containerAnimation:ht,start:'left 100%',end:'left 58%',scrub:true}});
   gsap.fromTo(cd.querySelector('.mnum'),{xPercent:30},{xPercent:-30,ease:'none',scrollTrigger:{trigger:cd,containerAnimation:ht,start:'left right',end:'right left',scrub:true}});
  });
 }else cards.forEach((cd,i)=>gsap.fromTo(cd,{y:200*m,x:[-1,0,1][i]*180*m,rotationX:48,scale:.9,opacity:0},{y:0,x:0,rotationX:0,scale:1,opacity:1,ease:'power2.out',scrollTrigger:scr(cd,'top bottom','top 58%')}));
 // sessions-per-week numbers count up: cards already on screen when the track pins count as the section arrives
 gsap.utils.toArray('#courses [data-count]').forEach(el=>{const cd=el.closest('.mode'),seen=!ht||cd.offsetLeft<innerWidth*.8;
  gsap.from(el,{textContent:0,duration:1.2,ease:'power2.out',snap:{textContent:1},
   scrollTrigger:seen?{trigger:ht?cs:el,start:ht?'top 40%':'top 92%'}:{trigger:cd,containerAnimation:ht,start:'left 80%'}})});

 // 04 timetable: the days rise in a wave
 sec('timetable');
 gsap.fromTo('#board .day',{y:i=>(70+i*50)*m,opacity:0},{y:0,opacity:1,ease:'power2.out',scrollTrigger:scr('#board')});

 // 05 leaderboard: rows slide in one by one, names decode, the emblem turns
 sec('results');
 gsap.from('#lb',{y:56,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:play('#lb')});
 gsap.fromTo('#lb .lbr',{x:i=>(160+i*90)*m},{x:0,ease:'power2.out',scrollTrigger:scr('#lb')});
 ScrollTrigger.create({trigger:'#lb',start:'top 75%',once:true,onEnter:()=>gsap.utils.toArray('#lb .nm').forEach((n,i)=>gsap.to(n,{duration:1,delay:i*.12,scrambleText:{text:n.dataset.f,chars:GL,speed:.6}}))});
 gsap.fromTo('.season',{scale:.84,opacity:0},{scale:1,opacity:1,duration:1,ease:'back.out(1.5)',scrollTrigger:play('.season')});
 gsap.fromTo('.semb',{rotationY:-210},{rotationY:210,ease:'none',scrollTrigger:scr('.lbwrap','top bottom','bottom top')});

 // 06 join: steps pop up, the quest line draws from hex to hex and lights them
 sec('join');
 gsap.fromTo('#quest .step',{y:56,opacity:0},{y:0,opacity:1,duration:.9,stagger:.12,ease:'power3.out',scrollTrigger:play('#quest')});
 if(!c.narrow){
  const qtl=gsap.timeline({scrollTrigger:{trigger:quest,start:'top 90%',end:'top 48%',scrub:.6},onUpdate:()=>{const k=qtl.progress();qsteps.forEach((s,i)=>s.classList.toggle('lit',k>0&&k>=i/2-.01))}});
  qtl.fromTo(qfg[0],{strokeDashoffset:1},{strokeDashoffset:0,ease:'none'}).fromTo(qfg[1],{strokeDashoffset:1},{strokeDashoffset:0,ease:'none'});
 }else qsteps.forEach(s=>ScrollTrigger.create({trigger:s,start:'top 75%',onEnter:()=>s.classList.add('lit'),onLeaveBack:()=>s.classList.remove('lit')}));
 gsap.fromTo('.fees',{y:56,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',scrollTrigger:play('.fees','top 92%')});

 // 07 FAQ: questions fly in from the left, the help box from the right
 sec('faq');
 gsap.fromTo('.faq details',{x:i=>-(90+i*55)*m,opacity:0},{x:0,opacity:1,ease:'power2.out',scrollTrigger:scr('.faqwrap')});
 gsap.fromTo('.ask',{x:200*m,opacity:0},{x:0,opacity:1,ease:'power2.out',scrollTrigger:scr('.faqwrap')});

 // 08 contact: the map zooms out to fit, the pin drops and bounces, the tiles slide in
 sec('contact');
 gsap.fromTo('.radar',{scale:.86,opacity:0},{scale:1,opacity:1,duration:1,ease:'power3.out',scrollTrigger:play('.radar')});
 gsap.fromTo('.radar svg',{scale:1.5},{scale:1,ease:'none',scrollTrigger:scr('.contact')});
 gsap.fromTo('.radar .pins',{y:-120},{y:0,ease:'bounce.out',scrollTrigger:scr('.contact')});
 gsap.fromTo('.contact .tile',{x:i=>(140+i*45)*m,opacity:0},{x:0,opacity:1,ease:'power2.out',scrollTrigger:scr('.tiles')});
 gsap.fromTo('.ctabar',{y:80,opacity:0},{y:0,opacity:1,ease:'power2.out',scrollTrigger:scr('.ctabar','top bottom','top 72%')});

 // footer: the giant ASCEND letters rise one by one
 gsap.fromTo('.footword span',{yPercent:i=>75+i*16},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.foot',start:'top bottom',end:'bottom bottom',scrub:.8}});

 // whole page: XP bar, solid top bar, and the band marquees react to scroll speed and direction
 ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{gsap.set(xpbar,{scaleX:s.progress});topbar.classList.toggle('solid',s.scroll()>30);
  const d=s.direction||1,v=s.getVelocity();
  const k=d*(1+Math.min(6,Math.abs(v)/380));if(Math.abs(k-TSP.v)>.15||Math.sign(k)!==Math.sign(TSP.v)){boost&&boost.kill();boost=gsap.timeline().to(TSP,{v:k,duration:.25,ease:'power2.out',onUpdate:applyTS}).to(TSP,{v:d,duration:1.5,ease:'power2.out',onUpdate:applyTS})}
  skew(gsap.utils.clamp(-12,12,v/-200));calm&&calm.kill();calm=gsap.delayedCall(.12,()=>skew(0))}});

 return ()=>{boost&&boost.kill();calm&&calm.kill();smoother=null;root.classList.remove('smooth');cs.classList.remove('is-h')};
}

// mouse only: course cards tilt toward the pointer, buttons are magnetic, a diamond cursor trails the pointer
function pointerFX(){
 document.querySelectorAll('.mode').forEach(md=>{const inn=md.querySelector('.mode-in'),rx=gsap.quickTo(inn,'rotationX',{duration:.6,ease:'power3'}),ry=gsap.quickTo(inn,'rotationY',{duration:.6,ease:'power3'});
  md.addEventListener('pointermove',e=>{const r=md.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;ry((x-.5)*11);rx((.5-y)*8);md.style.setProperty('--gx',(x*100).toFixed(1)+'%');md.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
  md.addEventListener('pointerleave',()=>{rx(0);ry(0)})});
 document.querySelectorAll('.btn,.enroll,#top .chip,.totop').forEach(b=>{
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.4,ease:'power3.out',overwrite:'auto'})});
  b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,duration:.9,ease:'elastic.out(1,.35)',overwrite:'auto'}))});
 const cur=document.getElementById('cursor'),cx=gsap.quickTo(cur,'x',{duration:.3,ease:'power3'}),cy=gsap.quickTo(cur,'y',{duration:.3,ease:'power3'});
 gsap.set(cur,{xPercent:-50,yPercent:-50,rotation:45});
 addEventListener('pointermove',e=>{const first=!cur.classList.contains('on');first?(cx(e.clientX,e.clientX),cy(e.clientY,e.clientY)):(cx(e.clientX),cy(e.clientY));
  cur.classList.add('on');cur.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button,summary,.mode')))},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>cur.classList.remove('on'));
}

// in-page links glide to their section (pinned sections land exactly where their pin starts)
function onAnchor(e){
 const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
 const h=a.getAttribute('href');if(h.length<2)return;
 let t=h==='#home'?null:document.querySelector(h);if(h!=='#home'&&!t)return;
 e.preventDefault();
 const pinned=t&&(t.id==='about'||t.classList.contains('is-h'));
 if(t&&t.parentElement.classList.contains('pin-spacer'))t=t.parentElement;
 const y=t?posOf(t,pinned?'top top':'top 70px'):0;
 smoother?smoother.scrollTo(y,true):gsap.to(window,{duration:1.1,ease:'power3.inOut',overwrite:'auto',scrollTo:{y,autoKill:true}});
}

/* =================== contact: email chooser ===================
   A plain mailto: link does nothing on a computer with no mail app set up, so every email link
   opens a small box: the mail app, Gmail in the browser, or copy the address. */
(function(){
 const EMAIL='shahidfirdous113@gmail.com',SUBJECT='Admission enquiry - Ascend Coaching Centre',
  BODY='Hello Ascend Coaching Centre,\n\nName:\nClass (10 / 12):\nBatch I am interested in:\nPhone:\n\nMy question:\n',
  box=document.getElementById('mailbox'),app=document.getElementById('mbApp'),gm=document.getElementById('mbGm'),cp=document.getElementById('mbCp'),x=box.querySelector('.mb-x');
 const q=`subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
 app.href=`mailto:${EMAIL}?${q}`;
 gm.href=`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
 let last=null;
 function open(){last=document.activeElement;box.hidden=false;requestAnimationFrame(()=>box.classList.add('open'));smoother&&smoother.paused(true);setTimeout(()=>app.focus(),50)}
 function close(){box.classList.remove('open');smoother&&smoother.paused(false);setTimeout(()=>{box.hidden=true},300);last&&last.focus&&last.focus()}
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="mailto:"]');if(!a||box.contains(a))return;e.preventDefault();open()},true);
 app.addEventListener('click',()=>setTimeout(close,400));
 gm.addEventListener('click',()=>setTimeout(close,400));
 cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(EMAIL)}catch(err){const t=document.createElement('textarea');t.value=EMAIL;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
  cp.textContent='COPIED ✓';setTimeout(()=>{cp.textContent='COPY ADDRESS'},1800)});
 x.addEventListener('click',close);
 box.addEventListener('click',e=>{if(e.target===box)close()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)close()});
})();

/* =================== contact: enquiry form -> ENQUIRY_URL ===================
   Sends JSON: {name, phone, email, batch, message}. These names must match what the Lambda reads. */
(function(){
 const form=document.getElementById('enqForm'),msg=document.getElementById('enqMsg'),btn=form.querySelector('button');
 const say=(text,state)=>{msg.textContent=text;msg.className=state||''};
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(btn.disabled)return;
  const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
  const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),20000);
  btn.disabled=true;btn.textContent='SENDING…';say('');
  try{
   const r=await fetch(ENQUIRY_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:stop.signal});
   const out=await r.json().catch(()=>({}));
   if(!r.ok||out.ok===false)throw new Error(out.error||'HTTP '+r.status);
   form.reset();say('Thank you! Your enquiry has been sent.','ok');
  }catch(err){console.error('Enquiry failed:',err);say('We could not confirm your enquiry was sent. Please call +91 70668 73498 or use the email button.','bad')}
  finally{clearTimeout(timer);btn.disabled=false;btn.textContent='SEND ENQUIRY'}
 });
})();
