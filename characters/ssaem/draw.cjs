// 빵쌤 캐릭터(2차 확정: reference.png 기준). draw({...}) → SVG 내용(600x600)
// 안쪽 좌표는 reference.png의 큰 빵쌤 픽셀 좌표를 그대로 씀. 몸 가운데 x=288, 턱 y=337, 발바닥 y=521
const SKIN='#fedbc0',SKINL='#e79c7c',HANDL='#c97f62',SOFT='#f7ad8c',HAIR='#653b2b',HAIRL='#42211a',HAIRH='#995d43',DARK='#4a2721',FRAME='#5b5260';
const ln=(d,c=DARK,w=5,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const sh=(d,f,s,w=5)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
let uid=0;

// ── 얼굴
const EL=[228,232],ER=[351,237];
const eyes=(kind='open',[dx,dy]=[0,0],lid=1)=>[EL,ER].map(([x,y],i)=>{
 if(kind!=='happy'&&kind!=='half'&&lid<.4)kind='closed';
 if(kind==='happy')return ln(`M${x-15} ${y+9}Q${x} ${y-21} ${x+15} ${y+9}`,DARK,7);
 if(kind==='closed')return ln(`M${x-16} ${y-2}Q${x} ${y+17} ${x+16} ${y-2}`,DARK,7);
 if(kind==='half')return `<path d="M${x-15} ${y-3}H${x+17}C${x+17} ${y+25} ${x-13} ${y+25} ${x-15} ${y-3}Z" fill="${DARK}"/><circle cx="${x-3+dx}" cy="${y+6}" r="4.5" fill="#fff"/>${ln(`M${x-22} ${y-5}H${x+21}`,DARK,7)}`;
 const b=kind==='wide'?1.1:1,X=x+1+dx,Y=y+1+dy;
 return `<g transform="translate(0 ${Y*(1-lid)}) scale(1 ${lid})"><ellipse cx="${X}" cy="${Y}" rx="${17*b}" ry="${19*b}" fill="${DARK}"/><circle cx="${X+4.5}" cy="${Y-7.5}" r="${6.3*b}" fill="#fff"/></g>`}).join('');
const BROW={calm:['M211 183Q231 172 249 182','M335 184Q355 177 374 189'],up:['M210 178Q230 164 250 176','M334 179Q355 169 375 184'],worry:['M211 188Q230 186 247 176','M335 181Q351 190 372 193'],quirk:['M211 185Q230 178 250 183','M334 178Q355 166 375 182']};
const ML='#4f1d17',MD='#932f36',TG='#e0586a';
const mouthful=(d,ton,teeth='')=>{const i='m'+(++uid);return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${MD}"/><g clip-path="url(#${i})">${ton}${teeth}</g>`+sh(d,'none',ML,5.5)};
const MOUTH={
 open:()=>mouthful('M255 280Q288 294 321 279C321 306 308 321 288 321C268 321 255 306 255 280Z',`<ellipse cx="288" cy="318" rx="22" ry="13" fill="${TG}"/>`,'<path d="M264 283Q288 292 313 282Q311 294 288 295T264 283Z" fill="#fff"/>'),
 talk:()=>mouthful('M259 281Q288 298 317 282C316 303 304 314 288 314C271 314 261 302 259 281Z',`<ellipse cx="288" cy="309" rx="19" ry="8" fill="${TG}"/>`),
 small:()=>mouthful('M271 286Q288 293 305 286C304 300 298 308 288 308S272 300 271 286Z',`<ellipse cx="288" cy="305" rx="12" ry="6" fill="${TG}"/>`),
 o:()=>mouthful('M288 279C298 279 303 288 303 297S297 314 288 314S273 306 273 297S278 279 288 279Z',`<ellipse cx="288" cy="312" rx="13" ry="10" fill="${TG}"/>`),
 smile:()=>ln('M262 284Q288 312 314 284',ML,6),
 sad:()=>ln('M270 298Q288 281 306 298',ML,6),
 side:()=>ln('M274 297Q290 286 304 294',ML,6),
};
const head=p=>`<g id="head" transform="rotate(${(p.tilt||0)} 288 338)">
 <path transform="rotate(${p.curl||0} 305 80)" d="M305 82C300 58 309 45 327 42" fill="none" stroke="${HAIRL}" stroke-width="15.5" stroke-linecap="round"/><path transform="rotate(${p.curl||0} 305 80)" d="M305 82C300 58 309 45 327 42" fill="none" stroke="${HAIR}" stroke-width="7" stroke-linecap="round"/>
 ${sh('M141 213C107 214 107 270 153 270L170 262V215ZM436 224C470 226 466 285 420 282L404 274V226Z',SKIN,SKINL)}
 ${sh('M145 205C143 245 148 262 156 276C178 317 232 337 293 337C356 337 401 316 421 284C431 266 438 240 436 210L415 120L380 94H220L165 120Z',SKIN,SKINL)}
 <path d="M143 214L160 214V262L152 266Q143 244 143 214ZM434 224L418 224V272L424 276Q434 252 434 224Z" fill="${SKIN}"/>
 <path d="M137 229Q129 236 134 245L143 252Q146 240 143 229ZM440 242Q448 249 444 259L432 264Q431 251 436 242Z" fill="#fdc3a4"/>
 <g fill="#ff9c93" opacity=".82"><ellipse cx="195" cy="278" rx="20" ry="14.5"/><ellipse cx="380" cy="286" rx="20" ry="14.5"/></g>
 ${ln('M283.500 264.500Q287 269 292.500 265.500',SOFT,6)}
 <g fill="#fff" fill-opacity=".34"><circle cx="228" cy="232" r="39"/><circle cx="351" cy="237" r="39"/></g>
 <g id="eyes">${eyes(p.eyes,p.look,p.lid)}</g>
 ${ln('M202 217Q206 208 214 204M325 221Q328 213 336 208','#fff',5,'opacity=".75"')}
 <g fill="none" stroke="${FRAME}" stroke-width="6.500" stroke-linecap="round"><circle cx="228" cy="232" r="39"/><circle cx="351" cy="237" r="39"/><path d="M267 229Q290 219 312 232M189 226L152 220M390 234L431 232.500"/></g>
 <g id="mouth">${MOUTH[p.mouth||'talk']()}</g>
 <g id="hair">${sh('M311 80C296 67 275 60 250 60C180 60 129 110 129 172C129 194 134 214 142 233Q144 237 146 232C148 200 165 181 190 167C240 167 291 147 316 110C312 100 311 90 311 80Z',HAIR,HAIRL)}${sh('M311 80C325 70 340 67 360 67C415 67 454 115 454 172C454 197 447 222 436 244Q434 247 433 241C432 212 423 192 403 178C360 172 330 148 316 110C312 100 311 90 311 80Z',HAIR,HAIRL)}
 ${ln('M175.500 117.500Q195 90 232 82.500M384 94Q404 101 414.500 118.500',HAIRH,11)}${ln('M211 152Q250 148 279 121M343 128Q361 155 394 161','#4f2c21',5)}</g>
 <g id="brows">${BROW[p.brow||'calm'].map(d=>ln(d,HAIRL,8)).join('')}</g></g>`;

// ── 손: 손목 (0,0), 위(-y)로 뻗음. 두 겹(테두리→살색)으로 그려 이음새가 없음
const HAND={
 fist:{s:'<ellipse cy="-23" rx="25" ry="26"/>',l:'M-9 -29Q-4 -34 4 -30M-7 -18Q-1 -22 6 -18'},
 palm:{s:'<ellipse cx="1" cy="-28" rx="25" ry="26"/><path d="M14 -34L26 -54M5 -40L8 -62M-6 -38L-11 -59M-14 -32L-29 -43" class="f"/><path d="M12 -20Q30 -22 37 -36" class="f"/>',l:'M16 -46L20 -52M-1 -47L-1 -55M-14 -43L-18 -49'},
 shaka:{s:'<ellipse cx="1" cy="-23" rx="26" ry="28"/><path d="M11 -30L36 -48" class="t"/><path d="M-10 -24L-27 -36" class="t"/>',l:'M-10 -26L9 -24M-9 -36Q-4 -45 6 -38'},
 point:{s:'<ellipse cy="-23" rx="25" ry="26"/><path d="M1 -36L3 -66" class="t"/>',l:'M-10 -27Q-4 -15 8 -20M4 -32L2 -20'},
};
const hand=k=>{const h=HAND[k],g=(c,e)=>`<g fill="${c}" stroke="${c}" stroke-linecap="round" stroke-width="${e*2}">${h.s.replaceAll('class="f"',`fill="none" stroke-width="${17+e*2}"`).replaceAll('class="t"',`fill="none" stroke-width="${19+e*2}"`)}</g>`;
 return `<g transform="scale(${k==='shaka'?1:1.04})">${g(HANDL,4.3)}${g(SKIN,0)}${ln(h.l,SOFT,4.5)}</g>`};
const ITEM={
 pencil:`${sh('M-16 -66L-3 -108Q0 -114 3 -108L16 -66Z','#fdd9ae','#c98444',4.500)}<path d="M-8.500 -90L-3 -108Q0 -114 3 -108L8.500 -90Q0 -86 -8.500 -90Z" fill="#3a2323" stroke="#2c1819" stroke-width="4" stroke-linejoin="round"/>${sh('M-16 -66Q-8 -60 0 -65Q8 -60 16 -66V34H-16Z','#238469','#145345',4.500)}<path d="M-5 -63Q0 -65 5 -62V34H-5Z" fill="#35a883"/>${sh('M-16 34H16V52Q16 60 8 60H-8Q-16 60 -16 52Z','#fe8589','#c84f5e',4.500)}`,
 ball:`<g transform="translate(0 -26)"><circle r="50" fill="#fb8a2e" stroke="#8a4016" stroke-width="5"/>${ln('M-50 0H50M0 -50V50M-34 -36Q-10 0 -34 36M34 -36Q10 0 34 36','#8a4016',5)}</g>`,
 hammer:`${sh('M-9 -62H9V52Q9 59 0 59T-9 52Z','#a9683a','#6b3a1f',4.500)}<rect x="-39" y="-92" width="76" height="36" rx="7" fill="#706c79" stroke="#423d4a" stroke-width="5"/>`,
 mic:`${sh('M-8 -40H8L6 34H-6Z','#3d3a45','#2a2730',4)}<circle cy="-52" r="23" fill="#8f93a0" stroke="#4f505c" stroke-width="5"/>${ln('M-22 -46L22 -55','#4f505c',5)}`,
};

// ── 팔: 각도 0=아래, 90=바깥, 180=위. [위팔각, 아래팔각, 위팔길이, 아래팔길이]
// 소매 윗선은 늘 조끼 어깨 끝(T)에서, 아랫선은 진동 끝(B)에서 시작해 팔을 움직여도 조끼와 이어짐
const T=[213,341],add=(p,q,k)=>[p[0]+q[0]*k,p[1]+q[1]*k],lerp=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],cl=x=>Math.max(0,Math.min(1,x));
function arm(right,[a,b,l1=38,l2=42],h='fist',{fill,line},item,tilt=14,hr=0,down){
 const B=right?[207,411]:[203,403]; // 양쪽 진동 끝 높이가 달라 따로 맞춤
 if(b<-185)b+=360;const fold=b<0;
 const d=t=>[-Math.sin(t*Math.PI/180),Math.cos(t*Math.PI/180)],nrm=v=>[-v[1],v[0]],u=d(a),v=d(b),S=[213,372],E=add(S,u,l1),W=add(E,v,l2),n=nrm(v),nu=nrm(u);
 let ne=[n[0]+nu[0],n[1]+nu[1]];const L=Math.hypot(...ne)||1;ne=[ne[0]/L,ne[1]/L];
 const bend=cl((b-a+40)/80);                                    // 0=안으로 접힘 1=위로 듦
 const oR=33-9*bend,iR=22+10*bend,Ko=add(E,ne,oR),Ki=add(E,ne,-iR),Wo=add(W,n,24),Wi=add(W,n,fold&&b>-100?-20:-24);
 // 볼록한 쪽은 크게, 오목한 쪽은 작게 둥글림
 const side=(P,K,Q,f)=>`${lerp(K,P,f)}Q${K} ${lerp(K,Q,f)}L${Q}`,fo=.92-.5*bend,fi=.35+.55*bend;
 let top=`M${T}L${side(T,Ko,Wo,fo)}`,bot=`M${B}L${side(B,Ki,Wi,fi)}`;
 let back=`${lerp(Ki,Wi,fi)}Q${Ki} ${lerp(Ki,B,fi)}L${B}`,shape=`${top}L${Wi}L${back}L240 376Z`,elbow='';
 if(fold){ // 접은 팔: 어깨 끝→둥근 팔꿈치→손목. 안쪽 선은 겨드랑이 쪽 짧은 주름
  const q=[u[0]-v[0],u[1]-v[1]],Q=Math.hypot(...q),o=[q[0]/Q,q[1]/Q],t=[o[1],-o[0]],Eo=add(E,o,24),k=cl(-(u[0]*v[0]+u[1]*v[1])),Ci=add(add(E,o,-14),t,-11*(1-k)),c1=add(add(lerp(T,Eo,.3),o,6*(1-k)),nu,9*k),low=`C${add(Eo,t,15+7*k)} ${add(Wo,v,-9)} ${Wo}`;
  top=`M${T}C${c1} ${add(Eo,t,-19-19*k)} ${Eo}${low}`;bot=`M${Ci}L${Wi}`;shape=`${top}L${Wi}L${B}L240 376Z`;elbow=[`M${Eo}${low}`,`M${Eo}${low}L${Wi}L${Ci}L${add(E,nu,17)}Z`,k>.5]}
 const m=s=>right?`<g transform="translate(576) scale(-1 1)">${s}</g>`:s,at=k=>`translate(${W[0]+v[0]*k} ${W[1]+v[1]*k})`;
 const cuff=fold&&b>-100?'':`<path d="M${add(lerp(W,Wo,.82),v,-5.5)}L${add(lerp(W,Wi,.82),v,-5.5)}" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>`;
 const outer=`<path d="${shape}" fill="${line}" stroke="${line}" stroke-width="5.500" stroke-linejoin="round"/>`,inner=`<path d="${shape}" fill="${fill}"/>${ln(top+'L'+Wi,line,5.5)}${down||fold?'':ln(bot,line,5.5)}${cuff}`;
 const hd=`${item?`<g transform="${at(22)} rotate(${-tilt}) scale(1.08)">${ITEM[item]}</g>`:''}<g transform="${at(1)} rotate(${180+b+hr})">${hand(h)}</g>`;
 // 앞겹: 팔꿈치 아래만 얼굴·옷 앞에 다시 그림. 접은 팔은 안쪽 선이 소매 주름이 됨
 const cut=k=>{const i='c'+(++uid),c=add(W,v,4);return [i,`<clipPath id="${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${Math.max(28,l2-2)+k}"/></clipPath>`]};
 const [i1,d1]=cut(0),[i2,d2]=cut(4);
 const front=down?m(hd):fold?m(`<path d="${elbow[1]}" fill="${fill}"/>${elbow[2]?`<circle cx="208" cy="400" r="9" fill="${fill}"/>`:''}${ln(elbow[0]+'L'+Wi,line,5.5)}${elbow[2]?'':ln(bot,line,5.5)}${cuff}${hd}`):m(`${d1}${d2}<path d="${shape}" fill="${fill}" clip-path="url(#${i1})"/><g clip-path="url(#${i2})">${ln(top+'L'+Wi,line,5.5)}${ln(bot,line,5.5)}</g>${cuff}${hd}`);
 return {outer:m(outer),inner:m(inner),front};
}

// ── 옷
const badge=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-17.500" y="-19" width="35" height="38" rx="8.500" fill="#5a3422" stroke="#41221a" stroke-width="4"/>${ln('M-8 -9.500H8M0 -9.500V10','#fff',5.6)}</g>`;
const collar=`<path d="M232 326H344L288 410Z" fill="#fff"/><path d="M262 330H314Q300 346 288 346T262 330Z" fill="#fdcdb0"/>${ln('M268 366L287 349L306 366','#b3c5e0',4.500)}`;
// 기준은 '아이디어' 자세의 조끼: 모든 자세가 같은 진동선과 은은한 무늬를 씀. 모서리만 살짝 둥글림
const VEST='M213 340Q222 331 233 331L246 334L285 398L326 336L346 333Q356 337 364 343C345 354 337 394 365 409.500Q370.500 412.500 371.500 418L377 448Q379 473 352 473L208 471Q188 469 191 447L198.500 408.500Q200 402 206 400.500C231 392 232 356 213 340Z';
const BODY='M213 340Q222 331 233 331H346Q356 337 364 347C360 372 362 392 371 413L380 450Q381 473 356 473H212Q188 472 190 449L200 402C208 384 212 360 213 340Z';
const wheat=(x,o)=>ln(`M${x} 388V440M${x-7} 384L${x} 395L${x+8} 386M${x-11} 405L${x} 416L${x+11} 403M${x-12} 425L${x} 437L${x+10} 425`,'#d08d2b',5,`opacity="${o}"`);
const SH={fill:'#c3d9f2',line:'#7391bf'};
const OUTFIT={
 vest:{sleeve:SH,pants:'#4d4450',body:()=>`${collar}${sh(VEST,'#f4b041','none',0)}${ln('M243 345L285 407L329 347','#dd9c36',9)}${(i=>`<clipPath id="${i}"><path d="${VEST}"/></clipPath><g clip-path="url(#${i})">${wheat(230,.45)}${wheat(348,.45)}</g>`)('c'+(++uid))}${ln('M194 448L375 451','#d08d2b',5.500)}${ln('M215 453V468M239 453V469M263 454V470M286 454V470M306 454V470M333 454V470M354 454V469','#d9962f',5)}${sh(VEST,'none','#a9681f',6)}${badge(316,424)}`},
 apron:{merge:1,sleeve:SH,pants:'#4d4450',body:sh(BODY,SH.fill,SH.line,5.5),over:`${collar}${sh('M224 333H247L257 372H320L330 333H352C340 370 344 396 371 409L381 451Q383 473 358 473H212Q188 472 191 449L203 412C236 398 236 366 224 333Z','#238a68','#125a45',5.5)}<path d="M247 424V404Q253 396 259 404V424Z" fill="#f6cf86" stroke="#c98f3f" stroke-width="3"/><path d="M320 424V406Q325 401 330 406V424Z" fill="#f08a6a" stroke="#b9573c" stroke-width="3"/>${sh('M245 421H331V440Q330 456 314 456H262Q246 456 245 440Z','#238a68','#176b52',4.5)}${badge(288,398,.94)}`},
 sport:{merge:1,sleeve:{fill:'#ef5350',line:'#a32b33'},pants:'#39405f',body:sh(BODY,'#ef5350','#a32b33',5.5),over:`${ln('M213 341C232 356 231 392 202 402M363 343C345 354 337 394 369 412','#a32b33',5)}<path d="M252 330H324L288 372Z" fill="#fff"/><path d="M266 330H310Q300 344 288 344T266 330Z" fill="#fdcdb0"/>${sh('M244 332L288 374L332 332L356 336Q352 360 330 364L288 374L246 364Q224 360 220 336Z','#e2474a','#a32b33',5)}${ln('M288 380V466','#fff',7)}${ln('M193 451H379','#c93c42',5)}${ln('M215 456V468M239 456V469M263 456V469M313 456V469M337 456V469M359 456V468','#d8464a',5)}${ln('M254 372Q264 402 288 410Q312 402 322 372','#fbbf3a',6)}<path d="M282 402H294V414H282Z" fill="#fbbf3a"/><circle cx="288" cy="422" r="12.500" fill="#ffcb3f" stroke="#e39d25" stroke-width="3.500"/>${badge(338,424,.94)}`},
 talk:{merge:1,sleeve:{fill:'#304c98',line:'#1c2b60'},pants:'#39405f',body:sh(BODY,'#304c98','#1c2b60',5.5),over:`${ln('M202 402Q213 398 218 389M369 412Q360 407 355 397','#1c2b60',5)}${collar}<path d="M279 356H297L302 368L296 374L306 416L288 442L271 416L280 374L274 368Z" fill="#fdc443" stroke="#d99a28" stroke-width="3.500" stroke-linejoin="round"/>${sh('M240 331L226 366L238 376L230 386L288 452L250 332ZM334 331L350 366L338 376L346 386L288 452L326 332Z','#304c98','#1c2b60',5)}${ln('M288 452V471','#1c2b60',5)}<circle cx="289" cy="459" r="5" fill="#dfe6f4"/>${badge(341,432,.78)}`},
};
const legs=c=>`${sh('M222 466H270V494H222ZM297 466H345V494H297Z',c,'#2f2833',4.500)}${sh('M200 518C196 499 212 488 226 487Q240 485 252 490Q262 488 270 489L271 514Q271 520 265 520H203Q200 520 200 518ZM367 518C371 499 355 488 341 487Q327 485 315 490Q305 488 297 489L296 514Q296 520 302 520H364Q367 520 367 518Z','#603727','#3e1e16',4.500)}`;

const bang=(x,y,r,c,l=30)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(1.25 1.1)" d="M-9 ${-l/2}Q0 ${-l/2-7} 9 ${-l/2}L5 ${l/2}Q0 ${l/2+5} -5 ${l/2}Z" fill="${c}"/>`;
const star=(x,y,r)=>`<path d="M${x} ${y-r}Q${x+r*.2} ${y-r*.2} ${x+r} ${y}Q${x+r*.2} ${y+r*.2} ${x} ${y+r}Q${x-r*.2} ${y+r*.2} ${x-r} ${y}Q${x-r*.2} ${y-r*.2} ${x} ${y-r}Z" fill="#fecb34" stroke="#fecb34" stroke-width="5" stroke-linejoin="round"/>`;
const heart=(x,y,s,r=0)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 30C-24 12 -34 0 -32 -14C-29 -31 -8 -33 0 -16C8 -33 29 -31 32 -14C34 0 24 12 0 30Z" fill="#fe6670" stroke="#f04f5e" stroke-width="3"/>`;
const FX={
 bang:[95,170,()=>bang(94,157,-28,'#fecb34',34)+bang(67,187,-62,'#fecb34',34)],
 bulb:[508,84,()=>`<g transform="translate(508 84) rotate(10) scale(.86)">${sh('M-19 40L-14 28H14L19 40L16 62Q0 74 -16 62Z','#706c79','#504a58',5)}<path d="M-18 34C-20 20 -42 10 -42 -12A42 42 0 0 1 42 -12C42 10 20 20 18 34Z" fill="#ffd54a" stroke="#fbb82c" stroke-width="5"/>${ln('M0 30V-4M-13 -14Q-14 -2 0 -3Q14 -2 13 -14','#f2991f',7)}${[-75,-42,0,42,75].map(r=>`<path transform="translate(0 -12) rotate(${r})" d="M0 -60V-72" stroke="#fecb34" stroke-width="12" stroke-linecap="round"/>`).join('')}</g>`],
 question:[492,112,()=>`<g transform="translate(492 112) rotate(8)">${ln('M-22 -26Q-18 -52 6 -49Q32 -44 24 -20Q18 -6 2 2V14','#4a78cc',16)}<circle cx="2" cy="40" r="10" fill="#4a78cc"/></g>`],
 sparkle:[288,120,()=>star(84,118,19)+star(488,74,21)+star(514,132,17)],
 shock:[288,170,()=>bang(76,146,-38,'#ef4b50',36)+bang(108,120,-22,'#ef4b50',36)+bang(500,146,38,'#ef4b50',36)+bang(468,120,22,'#ef4b50',36)],
 tear:[236,322,()=>`<g transform="translate(11 -46)"><path d="M222 330C230 344 238 351 238 362A16 16 0 0 1 206 362C206 351 214 344 222 330Z" fill="#7cc4f7" stroke="#3b8ee6" stroke-width="4" stroke-linejoin="round"/>${ln('M213 361Q214 367 219 369','#fff',4)}</g>`],
 sweat:[474,118,()=>`<path d="M474 78C484 100 499 112 499 130A25 25 0 0 1 449 130C449 112 464 100 474 78Z" fill="#62b0f5" stroke="#3b8ee6" stroke-width="5" stroke-linejoin="round"/>${ln('M459 128Q460 139 470 142','#fff',6)}`],
 heart:[288,270,()=>`${heart(96,280,.95,-14)}${heart(480,282,.95,14)}<g stroke="#fff" stroke-width="0"><path transform="translate(288 424) scale(1.480)" d="M0 30C-24 12 -34 0 -32 -14C-29 -31 -8 -33 0 -16C8 -33 29 -31 32 -14C34 0 24 12 0 30Z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round"/></g>${heart(288,424,1.48)}`],
};
// 움직임용 값: lid 눈꺼풀, curl 삐친 머리, breath 숨, dy 점프, sq 눌림, fxs 효과 크기
function draw(p={}){uid=uid%9000;const o=OUTFIT[p.outfit||'vest'],A=p.L||[27,4,38,34],B=p.R||[27,4,38,34],dn=x=>x[0]<36&&x[1]<30&&x[1]>-12;
 const l=arm(0,A,p.handL,o.sleeve,p.itemL,p.tiltL,p.rotL,dn(A)),r=arm(1,B,p.handR,o.sleeve,p.itemR,p.tiltR,p.rotR,dn(B));
 const {breath=0,dy=0,sq=1,fxs=1}=p,s=1+dy/260;
 const torso=o.merge?l.outer+r.outer+o.body+l.inner+r.inner+o.over:l.outer+l.inner+r.outer+r.inner+o.body();
 const heartF=p.fx==='heart',fx=p.fx?(([x,y,f])=>`<g transform="translate(${x*(1-fxs)} ${y*(1-fxs)}) scale(${fxs})">${f()}</g>`)(FX[p.fx]):'';
 return `<g transform="translate(12 35)"><ellipse cx="284" cy="519" rx="${137*s}" ry="${21*s}" fill="#5f8cc0" opacity=".34"/><g transform="translate(${286*(sq-1)} ${521*(1-sq)+dy}) scale(${2-sq} ${sq})">${legs(o.pants)}<g transform="translate(0 ${breath})"><g id="body">${torso}</g><g transform="translate(0 ${breath*.6})">${head(p)}</g>${heartF?fx:''}${l.front}${r.front}</g></g>${heartF?'':fx}</g>`}
const POSES={
 main:['기본',{L:[75,131,38,50],handL:'shaka',R:[62,100,38,30],itemR:'pencil',tiltR:17,mouth:'talk',fx:'bang'}],
 hello:['인사',{L:[78,132],handL:'palm',R:[27,6,38,34],mouth:'open',brow:'up',tilt:-2,fx:'bang'}],
 joy:['신남',{L:[84,132],R:[84,132],mouth:'open',eyes:'happy',brow:'up',tilt:-2,fx:'sparkle'}],
 wow:['놀람',{L:[84,108],handL:'palm',R:[84,108],handR:'palm',mouth:'o',brow:'up',tilt:-2,fx:'shock'}],
 think:['고민',{L:[50,-58,38,24],R:[10,-150,44,53],handR:'point',mouth:'side',look:[4,-5],brow:'quirk',fx:'question'}],
 idea:['아이디어',{L:[48,-52,40,27],R:[76,146],handR:'point',rotR:28,mouth:'open',brow:'up',tilt:-2,fx:'bulb'}],
 teach:['설명',{L:[80,104],handL:'palm',R:[76,108],itemR:'pencil',tiltR:30,mouth:'talk',brow:'calm',tilt:-2}],
 tired:['지침',{L:[27,4,38,34],R:[27,4,38,34],mouth:'sad',eyes:'half',brow:'worry',fx:'sweat'}],
 cheer:['응원',{L:[50,-50,38,22],R:[50,-50,38,22],mouth:'smile',eyes:'closed',brow:'calm',tilt:-2,fx:'heart'}],
 sad:['슬픔',{L:[24,2,38,34],R:[24,2,38,34],mouth:'sad',look:[0,6],brow:'worry',tilt:3,fx:'tear'}],
 help:['도움 요청',{L:[88,152,44,50],handL:'palm',R:[27,6,38,34],mouth:'small',brow:'worry',tilt:-2,fx:'sweat'}],
 apron:['만들기 수업',{outfit:'apron',L:[48,-52,40,27],R:[70,124],itemR:'hammer',tiltR:17,mouth:'open',brow:'up',tilt:-2}],
 sport:['체육 수업',{outfit:'sport',L:[84,134],R:[52,74,40,40],itemR:'ball',tiltR:0,mouth:'open',eyes:'happy',brow:'up',tilt:-2}],
 talk:['연수·발표',{outfit:'talk',L:[80,104],handL:'palm',R:[14,-168,45,38],itemR:'mic',tiltR:-12,mouth:'talk',brow:'calm',tilt:-2}],
};
module.exports={draw,POSES};
