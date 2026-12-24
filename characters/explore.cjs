// 그림체 자체가 다른 빵쌤 시안 6종: node characters/explore.cjs
const fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const out=path.join(__dirname,'v3');

// 1. 1930년대 고무호스 만화
function retro(){const K='#1d1a18',W='#fffaf0';
 const glove=(x,y,r,f=1)=>{const g='<ellipse cx="-15" cy="-25" rx="10" ry="19" transform="rotate(-22 -15 -25)"/><ellipse cx="3" cy="-31" rx="10" ry="20"/><ellipse cx="21" cy="-23" rx="10" ry="18" transform="rotate(24 21 -23)"/><ellipse cx="-29" cy="2" rx="17" ry="9" transform="rotate(20 -29 2)"/><circle r="25"/>';
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${f} 1)"><g fill="${K}" stroke="${K}" stroke-width="13">${g}</g><g fill="${W}">${g}</g><path d="M-6 -10V-20M10 -9V-18" stroke="${K}" stroke-width="4" stroke-linecap="round"/></g>`};
 const shoe=(x,y,r,f)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${f} 1)"><path d="M-22 14V-16Q0 -28 18 -14Q70 -20 72 14Z" fill="#c8372d" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-24 16H74" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M36 -8Q52 -8 57 1" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round"/></g>`;
 const eye=(x)=>`<ellipse cx="${x}" cy="222" rx="29" ry="43" fill="${W}" stroke="${K}" stroke-width="7"/><path d="M${x+3} 236L${x+24} 214A19 29 0 1 0 ${x+24} 248Z" fill="${K}"/>`;
 return `<ellipse cx="300" cy="553" rx="150" ry="13" fill="${K}" opacity=".18"/>
 <g fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"><path d="M262 390C255 450 285 470 262 528"/><path d="M342 390C365 440 420 420 446 462"/><path d="M182 288C105 290 88 350 158 368"/><path d="M418 270C480 285 510 240 492 190"/></g>
 ${shoe(262,530,0,-1)}${shoe(450,468,-38,1)}
 <g transform="rotate(-5 300 260)"><path d="M192 398Q176 398 176 380V268C138 250 146 140 224 132Q300 122 376 132C454 140 462 250 424 268V380Q424 398 408 398Z" fill="#d8b98a" stroke="${K}" stroke-width="10"/>
 <path d="M206 378V256C172 240 178 162 232 156Q300 148 368 156C422 162 428 240 394 256V378Z" fill="${W}"/>
 <path d="M205 112L302 66L402 100L304 146Z" fill="${K}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/><path d="M390 104Q420 118 414 154" fill="none" stroke="#c8372d" stroke-width="7"/><path d="M406 152h16l5 26h-26Z" fill="#c8372d"/>
 ${eye(262)}${eye(338)}<path d="M236 166Q256 150 276 162M324 160Q346 148 366 166" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
 <ellipse cx="300" cy="266" rx="17" ry="11" fill="${K}"/>
 <path d="M222 288Q300 316 378 288Q370 366 300 366T222 288Z" fill="${K}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M233 296Q300 318 367 296L364 312Q300 330 236 312Z" fill="${W}"/><path d="M262 356Q300 324 338 356Q300 370 262 356Z" fill="#c8372d"/><path d="M212 294q4 -16 18 -13M388 294q-4 -16 -18 -13" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/></g>
 ${glove(165,370,100)}<path d="M430 205L545 105" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M430 205L545 105" stroke="${W}" stroke-width="9" stroke-linecap="round"/>${glove(491,166,12)}`}

// 2. 픽셀 게임 용사
function pixel(){
 const map=[
'.........................',
'.......KKKKKKKK..........',
'.....KKCCCCCCCCKK....KK..',
'....KCCFFFFFFFFCCK..KTTK.',
'....KCFFFFFFFFFFCK..KTYK.',
'....KRRRRRRRRRRRRK..KYYK.',
'....KRWWKRRRRWWKRK..KYYK.',
'.....KRRRRRRRRRRK...KYYK.',
'.....KCFFFFFFFFCK...KYYK.',
'.....KCFFKKKKFFCK...KYYK.',
'...DDKCFFFFFFFFCK..KKYYKK',
'..DDDKCCCCCCCCCCK..KGGGGK',
'..DDDDKKKKKKKKKK....KGGK.',
'..DDDKVVVLVVVVVKKKKKHHK..',
'.DDDKSKVLLLVVVVKSSSSHK...',
'.DDKSSKVVLVVVVVKKKKKK....',
'.DDKHHKLLLLLLLLK.........',
'.DDDKKKVVVVVVVVK.........',
'.DDD..KBBBKKBBBK.........',
'..DD..KBBK..KBBK.........',
'.....KOOOK..KOOOK........',
'.....KKKKK..KKKKK........'];
 const c={K:'#201a33',C:'#c9803f',F:'#ffe9b8',R:'#e4405c',W:'#ffffff',D:'#e4405c',V:'#4c7ff0',L:'#ffd34d',S:'#6fa0ff',H:'#ffe9b8',B:'#3b3f73',O:'#8b5a3c',T:'#2c2540',Y:'#ffd34d',G:'#ff93a5'};
 const px=(m,x,y,s)=>m.map((r,j)=>[...r].map((q,i)=>c[q]?`<rect x="${x+i*s}" y="${y+j*s}" width="${s+.3}" height="${s+.3}" fill="${c[q]}"/>`:'').join('')).join('');
 const mini=['.KKKKK.','KCCCCCK','KCFFFCK','.KFFFK.','.KKKKK.'];
 let s='';for(let i=0;i<10;i++)s+=`<g transform="translate(${i*60} 520)"><path d="M0 0H60V80H0Z" fill="#6b4a8f"/><path d="M0 0H60V20H0Z" fill="#58c97b"/><path d="M0 20H10V30H0ZM30 20H40V30H30ZM20 50H30V60H20ZM45 60H55V70H45Z" fill="#513670"/></g>`;
 return s+[0,1,2].map(i=>px(mini,30+i*62,30,7)).join('')+`<g fill="#fff"><path d="M470 38h40v10h-40zM485 23h10v40h-10z"/><path d="M535 38h40v10h-40zM550 20h10v10h-10zM550 56h10v10h-10z"/></g>`+px(map,75,102,19)}

// 3. 무표정한 바게트, 기하학 포스터
function baguette(){const K='#17213b';
 return `<circle cx="300" cy="300" r="215" fill="#f7c548"/>
 <path d="M274 440V548H232M326 440V548H368" fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>
 <path d="M240 115A60 85 0 0 1 360 115V410A60 45 0 0 1 240 410Z" fill="#e8964a"/><path d="M300 30A60 85 0 0 1 360 115V410A60 45 0 0 1 300 455Z" fill="#c97434"/>
 <g stroke="#ffe0a6" stroke-width="13" stroke-linecap="round"><path d="M270 92L318 64M262 128L338 86"/></g>
 <path d="M240 258H360V410A60 45 0 0 1 240 410Z" fill="${K}"/><rect x="234" y="240" width="132" height="34" rx="8" fill="#2c3b63"/>
 <g><circle cx="272" cy="172" r="24" fill="#fff"/><circle cx="328" cy="172" r="24" fill="#fff"/><path d="M248 172A24 24 0 0 1 296 172ZM304 172A24 24 0 0 1 352 172Z" fill="${K}"/><circle cx="276" cy="181" r="7" fill="${K}"/><circle cx="332" cy="181" r="7" fill="${K}"/><path d="M296 170H304" stroke="${K}" stroke-width="6"/></g>
 <path d="M282 217H318" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
 <path d="M242 300L172 366L262 384" fill="none" stroke="#2c3b63" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/><path d="M358 300L442 340L446 262" fill="none" stroke="#2c3b63" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>
 <rect x="248" y="342" width="88" height="66" fill="#e5533d"/><path d="M292 342V408" stroke="#fff" stroke-width="5"/><circle cx="262" cy="386" r="14" fill="#e8964a"/>
 <circle cx="446" cy="250" r="15" fill="#e8964a"/><path d="M446 236V196" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`}

// 4. 토스터 로봇 (입체)
function robot(){return `<defs><linearGradient id="r1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a76"/><stop offset=".5" stop-color="#f2603f"/><stop offset="1" stop-color="#b93422"/></linearGradient><linearGradient id="r2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".5" stop-color="#aebbd0"/><stop offset="1" stop-color="#6d7a93"/></linearGradient><linearGradient id="r3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d3e66"/><stop offset="1" stop-color="#0e1730"/></linearGradient><linearGradient id="r4" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9b9"/><stop offset="1" stop-color="#f3c983"/></linearGradient><filter id="rb" x="-20%" y="-150%" width="140%" height="400%"><feGaussianBlur stdDeviation="9"/></filter><filter id="rg" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
 <ellipse cx="300" cy="548" rx="185" ry="16" fill="#1c2540" opacity=".35" filter="url(#rb)"/>
 <g transform="rotate(7 300 160)"><path d="M232 262V140C204 128 208 62 254 56Q300 48 346 56C392 62 396 128 368 140V262Z" fill="#a9622d"/><path d="M244 262V134C218 122 224 74 258 69Q300 62 342 69C376 74 382 122 356 134V262Z" fill="url(#r4)"/>
 <g fill="none" stroke="#8a4a1f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M284 168C284 152 268 146 268 124A32 32 0 0 1 332 124C332 146 316 152 316 168Z"/><path d="M286 184H314M300 168V136L290 126M300 136L310 126"/></g></g>
 <g stroke="#ffd34d" stroke-width="9" stroke-linecap="round"><path d="M176 120L146 104M180 174L148 178M432 110L460 90M438 170L470 172"/></g>
 <path d="M130 372Q74 380 76 312" fill="none" stroke="url(#r2)" stroke-width="22"/><path d="M52 312V270Q54 254 66 268V288H88V268Q100 254 102 270V312Q78 332 52 312Z" fill="url(#r2)"/>
 <path d="M470 372Q532 384 530 446" fill="none" stroke="#8d9ab2" stroke-width="22"/><path d="M506 444V486Q508 500 520 488V468H542V488Q554 500 556 486V444Q530 426 506 444Z" fill="url(#r2)"/>
 <circle cx="205" cy="510" r="36" fill="#262c40"/><circle cx="205" cy="510" r="16" fill="url(#r2)"/><circle cx="395" cy="510" r="36" fill="#262c40"/><circle cx="395" cy="510" r="16" fill="url(#r2)"/>
 <path d="M190 232H410Q474 232 478 300L484 440Q484 492 432 492H168Q116 492 116 440L122 300Q126 232 190 232Z" fill="url(#r1)"/><path d="M196 238H404Q424 238 426 250T404 262H196Q174 262 174 250T196 238Z" fill="#5d1a12"/>
 <path d="M146 316Q150 272 186 270" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".65"/>
 <rect x="168" y="292" width="264" height="138" rx="40" fill="url(#r2)"/><rect x="180" y="303" width="240" height="116" rx="31" fill="url(#r3)"/>
 <g filter="url(#rg)" stroke="#7df5e2" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M222 340L246 356L222 372"/><path d="M378 340L354 356L378 372"/><path d="M276 372Q300 396 324 372"/></g><path d="M202 326Q208 314 226 314H290L252 404H214Q200 400 200 384Z" fill="#fff" opacity=".07"/>
 <circle cx="196" cy="461" r="14" fill="url(#r2)"/><circle cx="238" cy="461" r="14" fill="#ffd34d"/><rect x="330" y="452" width="86" height="18" rx="9" fill="#8f2718"/><rect x="330" y="452" width="50" height="18" rx="9" fill="#7df5e2"/>`}

// 5. 모양이 바뀌는 클레이 반죽
function dough(){const ball=(x,y,r,k,e)=>`<g><ellipse cx="${x}" cy="${y+r*.96}" rx="${r}" ry="${r*.16}" fill="#7a3d5c" opacity=".3" filter="url(#db)"/><ellipse cx="${x}" cy="${y}" rx="${r*1.04}" ry="${r*.95}" fill="url(#${k})"/><g fill="#3b2430"><circle cx="${x-r*.28}" cy="${y-r*.05}" r="${r*.1}"/><circle cx="${x+r*.28}" cy="${y-r*.05}" r="${r*.1}"/></g><path d="${e}" transform="translate(${x} ${y+r*.2})" fill="none" stroke="#3b2430" stroke-width="4" stroke-linecap="round"/></g>`;
 const g=(id,a,b,c)=>`<radialGradient id="${id}" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
 const body='M170 520C96 516 92 420 142 366C172 330 158 290 128 262C92 228 84 168 118 150C150 134 172 170 192 212C206 240 226 234 236 206C254 150 300 128 346 146C398 166 402 214 408 246C414 274 436 262 452 226C464 200 498 200 502 230C508 280 460 310 446 340C430 374 480 404 482 452C484 506 444 520 400 520Z';
 return `<defs>${g('d1','#fffdf4','#f6dfb8','#c9975f')}${g('d2','#fff0f2','#f7b3bd','#c96d83')}${g('d3','#f5fbe9','#bfdc9a','#7ba35a')}${g('d4','#eef8ff','#a9cdee','#6590bd')}<filter id="db" x="-60%" y="-200%" width="220%" height="500%"><feGaussianBlur stdDeviation="8"/></filter><filter id="ds" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="16" result="a"/><feOffset in="a" dx="-16" dy="-20" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="s"/><feFlood flood-color="#a8683c" flood-opacity=".6"/><feComposite in2="s" operator="in" result="c"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="c"/></feMerge></filter></defs>
 <ellipse cx="300" cy="526" rx="200" ry="20" fill="#7a3d5c" opacity=".35" filter="url(#db)"/>
 <path d="${body}" fill="url(#d1)" filter="url(#ds)"/>
 <path d="M112 92L125 120L156 124L133 145L139 176L112 160L84 176L90 145L67 124L98 120Z" fill="url(#d1)" stroke="#f3d8ad" stroke-width="12" stroke-linejoin="round"/>
 <g fill="none" stroke="#fff" stroke-linecap="round" opacity=".85"><path d="M262 190Q276 166 304 160" stroke-width="13"/><path d="M130 420Q132 400 148 386" stroke-width="11"/></g>
 <g fill="#3b2430"><ellipse cx="280" cy="262" rx="11" ry="15"/><ellipse cx="362" cy="258" rx="11" ry="15"/></g><circle cx="284" cy="256" r="4" fill="#fff"/><circle cx="366" cy="252" r="4" fill="#fff"/>
 <path d="M296 292Q324 334 350 289Q324 298 296 292Z" fill="#8c3b4c" stroke="#8c3b4c" stroke-width="7" stroke-linejoin="round"/><g fill="#f58f8f" opacity=".5" filter="url(#db)"><circle cx="246" cy="294" r="17"/><circle cx="396" cy="288" r="15"/></g>
 <path d="M208 402Q300 440 410 396M226 458Q306 482 398 452" fill="none" stroke="#c9975f" stroke-width="7" stroke-linecap="round" opacity=".35"/>
 ${ball(92,496,38,'d2','M-8 0Q0 9 8 0')}${ball(522,494,40,'d4','M-7 3H7')}${ball(456,122,30,'d3','M-6 0Q0 8 6 0')}`}

// 6. 아이가 크레용으로 그린 빵쌤
function crayon(){
 const hatch=(id,shape,color,x0,y0,x1,y1,step,w)=>{let d=`M${x0} ${y0}`,k=0;for(let t=0;t<(x1-x0)+(y1-y0);t+=step,k++){const a=[x0+t,y0],b=[x0,y0+t];d+=k%2?`L${a}L${[a[0]+step,a[1]]}`:`L${b}L${[b[0],b[1]+step]}`}
  return `<clipPath id="${id}"><path d="${shape}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/></g>`};
 const toast='M176 356L168 214C112 206 104 96 196 86C262 74 340 72 404 92C488 112 470 206 424 218L432 348C350 366 240 366 176 356Z',vest='M216 362L196 492L402 486L388 360Z';
 return `<defs><filter id="cr" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="8" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 4.6" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></defs><g filter="url(#cr)" stroke-linecap="round" stroke-linejoin="round">
 <g stroke="#ff9d1c" stroke-width="9" fill="none"><circle cx="70" cy="74" r="32" fill="#ffd21f"/><path d="M118 70L142 66M108 108L128 126M72 122L74 146"/></g>
 <path d="M10 556Q60 520 90 556T170 556T250 556T330 556T410 556T490 556T590 552" fill="none" stroke="#3fae52" stroke-width="13"/>
 ${hatch('h1',toast,'#f6bd62',100,70,480,370,11,10)}<path d="${toast}" fill="none" stroke="#8a4a22" stroke-width="13"/>
 ${hatch('h2',vest,'#e0a11c',190,355,410,500,10,10)}<path d="${vest}" fill="none" stroke="#a8700c" stroke-width="10"/><path d="M262 362L304 424L342 362" fill="none" stroke="#3c78d8" stroke-width="10"/>
 <g fill="none" stroke="#2b2b33" stroke-width="10"><circle cx="246" cy="208" r="43"/><circle cx="356" cy="202" r="49"/><path d="M289 204Q298 194 308 200"/><path d="M216 276Q300 346 392 268"/><path d="M232 292L240 280M368 292L362 278" /></g><circle cx="252" cy="214" r="13" fill="#2b2b33"/><circle cx="350" cy="208" r="13" fill="#2b2b33"/>
 <path d="M190 262q12 -14 20 0t20 0M388 252q12 -14 20 0t14 -2" fill="none" stroke="#ff6d8a" stroke-width="10"/>
 <g fill="none" stroke="#2b2b33" stroke-width="12"><path d="M210 392L112 336M112 336L82 340M112 336L92 308M112 336L118 304"/><path d="M394 392L486 326M486 326L474 296M486 326L506 298M486 326L518 330"/><path d="M252 494L246 548L214 550M352 490L362 546L394 548"/></g>
 <path d="M530 236C488 204 492 168 514 170Q528 172 532 188Q538 168 554 172C578 180 566 214 530 236Z" fill="#ff4d5e" stroke="#e8283c" stroke-width="7"/>
 <g fill="none" stroke="#7a52cc" stroke-width="9"><path d="M46 226L62 194L78 226M52 214H72"/></g><g fill="none" stroke="#1f9fd0" stroke-width="9"><path d="M482 60H526M504 38V82"/></g></g>`}

const C=[['retro','옛날 만화 빵쌤',retro,'#e9d6ab'],['pixel-hero','픽셀 용사 빵쌤',pixel,'#8ccdf2'],['baguette','시크한 바게트 쌤',baguette,'#f3efe4'],['toaster-robot','토스터 로봇',robot,'#cfdcf2'],['dough','변신하는 반죽',dough,'#f6c6cf'],['crayon','아이들이 그린 빵쌤',crayon,'#fffdf7']];
(async()=>{
 for(const [id,,f] of C)fs.writeFileSync(`${out}/${id}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">${f()}</svg>`);
 const html=`<!doctype html><meta charset=utf8><style>body{margin:0;width:1500px;display:grid;grid-template-columns:repeat(3,1fr);font-family:"Noto Sans KR",sans-serif;color:#2a2230}section{text-align:center}h2{font-size:32px;margin:26px 0 14px}svg{display:block;width:100%}</style>`+C.map(([,n,f,bg],i)=>`<section style="background:${bg}"><h2>${i+1}. ${n}</h2><svg viewBox="0 0 600 600">${f()}</svg></section>`).join('');
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:800},deviceScaleFactor:2});
 await p.setContent(html);await p.screenshot({path:`${out}/sheet.png`,fullPage:true});await b.close();
})();
