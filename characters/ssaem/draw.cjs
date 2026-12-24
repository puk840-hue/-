// 사람 빵쌤 캐릭터. draw({...}) → SVG 내용(600x600). 눈·눈썹·입·팔·손·옷을 따로 바꿀 수 있음
const K='#40302b',SKIN='#ffd2b2',SKIN2='#f2ab88',HAIR='#5b3a2e',HAIR2='#472b22',HAIR3='#855a47';
const ln=(d,c=K,w=7,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const EY=262,L=237,R=363;

const eyes=(kind='open',look=[0,0])=>[L,R].map((x,i)=>{
 const [dx,dy]=look,s=i?-1:1;
 if(kind==='happy')return ln(`M${x-17} ${EY+7}Q${x} ${EY-19} ${x+17} ${EY+7}`,K,8);
 if(kind==='closed')return ln(`M${x-16} ${EY-1}Q${x} ${EY+13} ${x+16} ${EY-1}`,K,8);
 if(kind==='tight')return ln(`M${x-13*s} ${EY-13}L${x+11*s} ${EY}L${x-13*s} ${EY+13}`,K,8);
 const big=kind==='wide'?1.18:1,X=x+dx,Y=EY+dy;
 const e=`<ellipse cx="${X}" cy="${Y}" rx="${15*big}" ry="${18.5*big}" fill="${K}"/><circle cx="${X+5}" cy="${Y-7}" r="${6*big}" fill="#fff"/><circle cx="${X-5}" cy="${Y+8}" r="2.8" fill="#fff"/>`;
 return kind==='half'?`<clipPath id="hf${i}"><rect x="${x-30}" y="${EY-1}" width="60" height="40"/></clipPath><g clip-path="url(#hf${i})">${e}</g>`+ln(`M${x-19} ${EY-1}H${x+19}`,K,7):e}).join('');

const BROW={calm:['M218 216Q236 206 254 213','M346 213Q364 206 382 216'],up:['M217 206Q236 193 255 203','M345 203Q364 193 383 206'],worry:['M218 219Q234 213 252 203','M348 203Q366 213 382 219'],firm:['M217 205Q236 207 255 216','M345 216Q364 207 383 205'],quirk:['M217 218Q236 212 255 217','M345 203Q364 190 383 203']};
const MOUTH={
 smile:ln('M276 317Q300 339 326 315'),
 open:`<path d="M270 312Q300 319 330 312Q329 351 300 351T270 312Z" fill="#8a3340" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M277 316Q300 321 323 316L321 324Q300 329 279 324Z" fill="#fff"/><path d="M284 344Q300 330 316 344Q300 351 284 344Z" fill="#ff8e93"/>`,
 talk:`<path d="M280 315Q300 320 320 315Q319 339 300 339T280 315Z" fill="#8a3340" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M290 334Q300 326 310 334Q300 339 290 334Z" fill="#ff8e93"/>`,
 o:`<ellipse cx="300" cy="327" rx="12" ry="15" fill="#8a3340" stroke="${K}" stroke-width="6"/>`,
 side:ln('M288 325Q303 317 318 322'),
 wavy:ln('M276 325Q284 316 292 325T308 325T324 325',K,6),
};
const glasses=`<g id="glasses"><g fill="#fff" fill-opacity=".3" stroke="#6b7482" stroke-width="6"><circle cx="${L}" cy="${EY}" r="39"/><circle cx="${R}" cy="${EY}" r="39"/></g>${ln(`M${L+39} ${EY-4}Q300 ${EY-15} ${R-39} ${EY-4}M${L-39} ${EY-5}L158 ${EY-9}M${R+39} ${EY-5}L442 ${EY-9}`,'#6b7482',6)}</g>`;
const glint=[L,R].map(x=>ln(`M${x-27} ${EY-9}Q${x-23} ${EY-23} ${x-12} ${EY-28}`,'#fff',5,'opacity=".9"')).join('');

const head=p=>`<g id="head" transform="rotate(${p.tilt||0} 300 365)">
 <g fill="${SKIN}"><ellipse cx="149" cy="270" rx="24" ry="28"/><ellipse cx="451" cy="270" rx="24" ry="28"/></g>${ln('M143 260Q133 271 145 282M457 260Q467 271 455 282',SKIN2,6)}
 <path d="M300 104C402 104 449 170 449 252C449 324 394 370 300 370S151 324 151 252C151 170 198 104 300 104Z" fill="${SKIN}"/>
 <g fill="#ff9f92" opacity=".6"><ellipse cx="201" cy="311" rx="21" ry="12"/><ellipse cx="399" cy="311" rx="21" ry="12"/></g>
 ${glasses}<g id="eyes">${eyes(p.eyes,p.look)}</g>${glint}
 ${ln('M294 294Q301 301 308 294',SKIN2,6)}<g id="mouth">${MOUTH[p.mouth||'smile']}</g>
 <path id="hair" d="M150 268C126 226 124 150 170 112C206 80 262 74 318 96C364 72 420 84 444 122C474 164 468 228 450 268C447 236 436 214 414 200C374 192 340 170 322 128C304 168 254 192 192 198C168 210 153 236 150 268Z" fill="${HAIR}"/>
 ${ln('M318 96Q316 112 322 128',HAIR2,5)}${ln('M294 142Q262 172 216 180M346 146Q372 172 404 180',HAIR2,5)}
 ${ln('M178 146Q198 114 238 106',HAIR3,10)}${ln('M396 110Q414 116 424 130',HAIR3,8)}
 ${ln('M306 92Q304 72 322 64',HAIR,11)}
 <g id="brows">${BROW[p.brow||'calm'].map(d=>ln(d,HAIR2,9)).join('')}</g></g>`;

// 손: 손목이 (0,0) 아래쪽, 위(-y)로 뻗는 방향
const HAND={
 fist:`<circle cy="-6" r="22" fill="${SKIN}"/>${ln('M-7 -14V-5M3 -15V-6',SKIN2,4)}`,
 palm:`<g stroke="${SKIN}" stroke-width="13" stroke-linecap="round"><path d="M-12 -10L-20 -36M-3 -12L-6 -42M6 -12L9 -40M13 -8L22 -31M-14 0L-32 -11"/></g><circle cy="-6" r="21" fill="${SKIN}"/>`,
 shaka:`<g stroke="${SKIN}" stroke-width="15" stroke-linecap="round"><path d="M10 -8L33 -28M-10 -6L-36 -20"/></g><circle cy="-6" r="22" fill="${SKIN}"/>${ln('M-8 -15V-5M0 -17V-6M8 -15V-5',SKIN2,4)}`,
 point:`<path d="M2 -10V-46" stroke="${SKIN}" stroke-width="14" stroke-linecap="round"/><circle cy="-6" r="22" fill="${SKIN}"/>${ln('M-8 -12V-3M10 -14V-5',SKIN2,4)}`,
};
// 얼굴 앞에 와도 손이 보이도록 살짝 진한 테두리를 두름
const edged=h=>{const b=h.replace(/<path d="[^"]*" fill="none"[^>]*>/g,'');return b.replaceAll(SKIN,SKIN2).replace(/stroke-width="(\d+)"/g,(m,n)=>`stroke-width="${+n+7}"`).replace(/ r="(\d+)"/g,(m,n)=>` r="${+n+3.5}"`)+h};
const ITEM={
 pencil:'<path d="M-14 48V-92L0 -125L14 -92V48Z" fill="#ffd9a8"/><path d="M-14 48H14V-92H-14Z" fill="#46a890"/><path d="M-5 48H5V-92H-5Z" fill="#6cc9b1"/><path d="M-6 -111L0 -125L6 -111Z" fill="#40302b"/><rect x="-14" y="30" width="28" height="9" fill="#d8dee6"/><rect x="-14" y="39" width="28" height="20" rx="7" fill="#ff9d94"/>',
 ball:'<circle cy="-44" r="36" fill="#f08a3c"/><path d="M-36 -44H36M0 -80V-8M-25 -70Q-6 -44 -25 -18M25 -70Q6 -44 25 -18" fill="none" stroke="#7d3f17" stroke-width="4"/>',
 hammer:'<rect x="-7" y="-72" width="14" height="122" rx="6" fill="#c98e55"/><path d="M-38 -96H26Q36 -96 36 -84T26 -72H-38Z" fill="#6b7482"/><path d="M-38 -96H-24V-72H-38Z" fill="#525a66"/>',
 mic:'<rect x="-9" y="-44" width="18" height="82" rx="8" fill="#40302b"/><rect x="-18" y="-84" width="36" height="46" rx="18" fill="#a9b3c0"/><path d="M-18 -58H18" stroke="#6b7482" stroke-width="4"/>',
};
// 팔: 0=아래, 90=바깥, 180=위. [위팔각, 아래팔각, 아래팔길이]
const arm=(side,[a,b,len=46],hand,sleeve,item,tilt=14,hr=0)=>{const d=t=>[-Math.sin(t*Math.PI/180),Math.cos(t*Math.PI/180)],S=[218,404],u=d(a),v=d(b),E=[S[0]+u[0]*44,S[1]+u[1]*44],W=[E[0]+v[0]*len,E[1]+v[1]*len];
 return `<g id="arm${side}" ${side==='R'?'transform="translate(600) scale(-1 1)"':''}>${item?`<g transform="translate(${W[0]+v[0]*18} ${W[1]+v[1]*18}) rotate(${-tilt})">${ITEM[item]}</g>`:''}<g transform="translate(${W[0]+v[0]*13} ${W[1]+v[1]*13}) rotate(${180+b+hr})">${edged(HAND[hand])}</g>
 <circle cx="${S[0]}" cy="${S[1]}" r="20" fill="${sleeve}"/><path d="M${S}L${E}L${W}" fill="none" stroke="${sleeve}" stroke-width="40" stroke-linejoin="round"/><path d="M${W[0]-v[1]*17} ${W[1]+v[0]*17}L${W[0]+v[1]*17} ${W[1]-v[0]*17}" stroke="#fff" stroke-opacity=".55" stroke-width="7" stroke-linecap="round" transform="translate(${-v[0]*5} ${-v[1]*5})"/></g>`};

const BODY='M244 352H356Q391 372 397 484Q398 508 374 508H226Q202 508 203 484Q209 372 244 352Z';
const badge=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 21V1C-28 -4 -26 -21 -12 -21H12C26 -21 28 -4 19 1V21Q19 25 15 25H-15Q-19 25 -19 21Z" fill="${HAIR}"/>${ln('M-8 -8H8M0 -8V13','#fff',5.5)}</g>`;
const collar=(c,s)=>`<path d="M250 352H350L300 432Z" fill="${c}"/><path d="M262 350L278 400L300 374L322 400L338 350Z" fill="#f7f9fb" stroke="${s}" stroke-width="3" stroke-linejoin="round"/>`;
const vest=(()=>{const c='#dba745',d='#c08c30';return `<path d="${BODY}" fill="${c}"/>${ln('M236 412V474M364 416V474',d,4)}${[236,364].map(x=>ln([0,1,2].map(i=>`M${x-9} ${418+i*20}Q${x} ${436+i*20} ${x+9} ${418+i*20}`).join(''),d,4)).join('')}<path d="M203 482Q202 508 226 508H374Q398 508 397 482Z" fill="${d}"/>${ln('M226 490V500M246 490V500M266 490V500M286 490V500M306 490V500M326 490V500M346 490V500M366 490V500','#dba745',4)}${collar('#d5dee7','#b9c5d1')}${ln('M247 355L300 438L353 355',d,9)}`})();
const OUTFIT={
 vest:{sleeve:'#bccad8',body:vest+badge(332,458,.8),legs:'#7b685a'},
 apron:{sleeve:'#bccad8',legs:'#7b685a',body:`<path d="${BODY}" fill="#d5dee7"/>${collar('#d5dee7','#b9c5d1')}${ln('M258 408L250 358M342 408L350 358','#2f6f6b',13)}<path d="M252 404H348L354 428Q388 440 392 484Q394 508 374 508H226Q206 508 208 484Q212 440 246 428Z" fill="#3b8580"/><path d="M252 456H348V480Q348 494 334 494H266Q252 494 252 480Z" fill="#2f6f6b"/><path d="M270 466V438M270 438L264 446M270 438L276 446" stroke="#ffd9a8" stroke-width="10" stroke-linecap="round"/><path d="M328 466V442" stroke="#ff8a70" stroke-width="10" stroke-linecap="round"/>${badge(300,430,.72)}<path d="M252 464H348V480Q348 494 334 494H266Q252 494 252 480Z" fill="#2f6f6b"/>`},
 sport:{sleeve:'#e2574c',legs:'#34466b',body:`<path d="${BODY}" fill="#e2574c"/><path d="M262 350L300 392L338 350Z" fill="#fff"/>${ln('M250 354Q276 394 300 396Q324 394 350 354','#c5443a',13)}${ln('M300 398V506','#fff',5)}${ln('M206 486H394','#c5443a',12)}${ln('M302 408V422','#ffd34d',7)}${badge(346,444,.72)}${ln('M272 398Q300 460 328 398','#ffd34d',4)}<circle cx="300" cy="438" r="10" fill="#ffd34d"/>`},
 talk:{sleeve:'#41557c',legs:'#41557c',body:`<path d="${BODY}" fill="#4d6592"/><path d="M252 352H348L304 474H296Z" fill="#dba745"/>${collar('#d5dee7','#b9c5d1')}<path d="M250 352L228 396L250 406L240 420L298 486L262 376ZM350 352L372 396L350 406L360 420L302 486L338 376Z" fill="#41557c"/><circle cx="300" cy="494" r="6" fill="#dfe6f0"/>${badge(352,452,.58)}`},
};
const legs=c=>`<path d="M268 492V538M332 492V538" stroke="${c}" stroke-width="33"/><path d="M287 553H229Q228 526 260 525H287ZM313 553H371Q372 526 340 525H313Z" fill="#493029" stroke="#493029" stroke-width="6" stroke-linejoin="round"/>${ln('M234 555H286M314 555H366','#d9c4a8',5)}`;

const FX={
 bulb:`<g transform="translate(524 98) rotate(12)"><circle r="31" fill="#ffd34d"/><path d="M-13 22H13V40Q0 50 -13 40Z" fill="#8d97a5"/>${ln('M-8 0L0 9L8 0M0 9V22','#c08c30',4)}${ln('M-46 -10L-58 -14M46 -10L58 -14M0 -46V-60M-32 -34L-42 -44M32 -34L42 -44','#f0a92a',7)}</g>`,
 question:`<g transform="translate(506 112) rotate(10)">${ln('M-17 -16Q-15 -38 5 -36Q26 -32 20 -10Q14 2 2 8V20','#5b78b0',12)}<circle cx="2" cy="42" r="7.5" fill="#5b78b0"/></g>`,
 sparkle:`<g fill="#ffc53d"><path d="M108 130Q112 152 134 156Q112 160 108 182Q104 160 82 156Q104 152 108 130ZM496 96Q499 112 515 115Q499 118 496 134Q493 118 477 115Q493 112 496 96Z"/></g>`,
 shock:ln('M112 176L88 158M124 138L110 112M488 176L512 158M476 138L490 112','#e2574c',9),
 sweat:`<g transform="translate(34 -6)"><path d="M452 142C466 164 472 172 472 184A20 20 0 0 1 432 184C432 172 438 164 452 142Z" fill="#7cc5ec"/>${ln('M443 184Q444 193 452 194','#fff',4)}</g>`,
 heart:`<path transform="translate(300 456) scale(1.45) translate(-300 -466)" d="M300 500C262 472 258 440 280 436Q294 435 300 450Q306 435 320 436C342 440 338 472 300 500Z" fill="#ee5a5f" stroke="#fff" stroke-width="6"/>`,
};
function draw(p={}){const o=OUTFIT[p.outfit||'vest'],A=p.L||[28,14],B=p.R||[28,14];
 return `<ellipse cx="300" cy="556" rx="118" ry="13" fill="${K}" opacity=".14"/>${legs(o.legs)}<g id="body">${o.body}</g>${head(p)}${arm('L',A,p.handL||'fist',o.sleeve,p.itemL,p.tiltL,p.rotL)}${arm('R',B,p.handR||'fist',o.sleeve,p.itemR,p.tiltR,p.rotR)}${p.fx?FX[p.fx]:''}`}
const POSES={
 main:['기본',{L:[72,140],handL:'shaka',R:[62,118],itemR:'pencil',brow:'calm',mouth:'smile'}],
 hello:['인사',{L:[96,140,40],rotL:22,handL:'palm',R:[28,10],mouth:'open',eyes:'open',brow:'up',tilt:-4}],
 joy:['신남',{L:[104,140,40],handL:'fist',R:[104,140,40],handR:'fist',mouth:'open',eyes:'happy',brow:'up',fx:'sparkle'}],
 wow:['놀람',{L:[84,124],handL:'palm',R:[84,124],handR:'palm',mouth:'o',eyes:'wide',brow:'up',fx:'shock'}],
 think:['고민',{L:[34,-72,48],handL:'fist',R:[30,-146,46],handR:'point',mouth:'side',look:[6,-7],brow:'quirk',tilt:4,fx:'question'}],
 idea:['아이디어',{L:[40,-52,40],R:[96,138,40],rotR:40,handR:'point',mouth:'open',brow:'up',look:[4,-4],fx:'bulb'}],
 teach:['설명',{L:[62,96],handL:'palm',R:[86,128],itemR:'pencil',tiltR:46,mouth:'talk',brow:'calm',look:[-3,0]}],
 tired:['지침',{L:[12,4],R:[12,4],mouth:'wavy',eyes:'half',brow:'worry',tilt:5,fx:'sweat'}],
 cheer:['응원',{L:[44,-48,34],R:[44,-48,34],mouth:'smile',eyes:'closed',brow:'calm',fx:'heart'}],
 apron:['만들기 수업',{outfit:'apron',L:[40,-52,40],R:[76,130],itemR:'hammer',mouth:'open',brow:'up'}],
 sport:['체육 수업',{outfit:'sport',L:[104,140,40],handL:'fist',R:[58,84],itemR:'ball',tiltR:0,mouth:'open',eyes:'happy',brow:'up'}],
 talk:['연수·발표',{outfit:'talk',L:[66,112],handL:'palm',R:[24,-128,42],itemR:'mic',tiltR:-10,mouth:'talk',brow:'calm'}],
};
module.exports={draw,POSES};
