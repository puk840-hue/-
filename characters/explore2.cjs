// 소재와 재질이 다른 빵쌤 시안 6종 (2차): node characters/explore2.cjs
const fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const out=path.join(__dirname,'v4');

// 1. 종이를 겹쳐 만든 붕어빵
function fish(){
 const scales=[];for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=292+c*40-(r%2)*20,y=262+r*36;if((x-290)**2/165**2+(y-312)**2/105**2<.86)scales.push(`<path d="M${x-20} ${y}A20 22 0 0 0 ${x+20} ${y}Z" fill="${(r+c)%2?'#d98a35':'#e7a04a'}"/>`)}
 return `<defs><filter id="ps" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="5" flood-color="#16323b" flood-opacity=".38"/></filter></defs>
 <g filter="url(#ps)"><circle cx="300" cy="290" r="232" fill="#f8ead0"/></g><g filter="url(#ps)"><path d="M68 290A232 232 0 0 0 532 290Q490 252 448 290T364 290T280 290T196 290T112 290T68 290Z" fill="#9fd3cf"/></g>
 <g transform="rotate(-14 300 310)"><g filter="url(#ps)"><path d="M446 310C480 280 512 218 566 212C552 260 548 286 530 312C550 340 556 366 570 412C512 404 480 344 446 310Z" fill="#b9682a"/></g><path d="M478 308L540 250M480 314L540 372M482 311H520" stroke="#8d4a1a" stroke-width="7" stroke-linecap="round"/>
 <g filter="url(#ps)"><path d="M220 210Q280 128 372 150Q360 190 384 216Z" fill="#b9682a"/><path d="M280 420Q300 474 364 476Q352 440 366 408Z" fill="#b9682a"/></g>
 <g filter="url(#ps)"><path d="M92 312C120 214 230 188 306 194C392 200 450 256 474 311C446 372 388 426 300 430C206 432 118 402 92 312Z" fill="#c9752c"/></g>
 <g filter="url(#ps)"><path d="M108 312C134 230 232 206 304 211C382 216 432 264 454 311C430 362 378 410 300 414C214 416 132 388 108 312Z" fill="#f0b45e"/></g>${scales.join('')}
 <g filter="url(#ps)"><path d="M262 216C222 254 218 366 262 410C200 408 128 380 108 312C132 240 206 218 262 216Z" fill="#f7cb80"/></g>
 <g filter="url(#ps)"><circle cx="186" cy="288" r="40" fill="#fff"/></g><circle cx="178" cy="291" r="19" fill="#26343a"/><circle cx="171" cy="283" r="6" fill="#fff"/><g fill="none" stroke="#26343a" stroke-width="9"><circle cx="186" cy="288" r="44"/><path d="M230 284L272 272M143 280L122 276"/></g>
 <path d="M112 338Q142 364 172 345" fill="none" stroke="#8d4a1a" stroke-width="9" stroke-linecap="round"/><circle cx="214" cy="350" r="15" fill="#ee8061"/>
 <g filter="url(#ps)"><path d="M262 318L334 292L342 366Z" fill="#e2503f"/><path d="M262 318L206 392L276 402Z" fill="#e2503f"/><circle cx="263" cy="320" r="16" fill="#b83a2d"/></g></g>
 <g filter="url(#ps)"><path d="M112 430Q150 396 196 430T280 430T364 430T448 430T494 418A232 232 0 0 1 112 430Z" fill="#3f8f97"/></g>
 <g filter="url(#ps)" fill="#fff"><circle cx="96" cy="196" r="17"/><circle cx="122" cy="154" r="11"/><circle cx="98" cy="124" r="7"/></g>`}

// 2. 구멍이 얼굴이 되는 프레첼, 팝아트
function pretzel(){const p='M222 392C250 330 290 320 310 270C335 200 350 105 425 105C505 105 525 210 494 292C460 385 380 425 300 425C220 425 140 385 106 292C75 210 95 105 175 105C250 105 265 200 290 270C310 320 350 330 378 392',K='#191528';
 const eye=x=>`<ellipse cx="${x}" cy="222" rx="45" ry="55" fill="#fff" stroke="${K}" stroke-width="8"/><circle cx="${x+10}" cy="236" r="21" fill="${K}"/><circle cx="${x+17}" cy="228" r="7" fill="#fff"/>`;
 return `<defs><pattern id="dot" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="12" cy="12" r="6" fill="#ff4f9a"/></pattern></defs>
 <path d="M300 20L350 82L436 32L446 118L552 112L512 200L590 256L510 312L560 404L456 410L430 500L346 446L290 540L238 448L150 496L140 404L36 396L88 306L10 250L92 194L54 100L160 112L176 26L252 82Z" fill="#fff36b"/><path d="M300 60L340 112L420 74L424 146L508 146L474 210L538 256L472 306L506 374L424 382L400 454L338 412L290 484L246 414L172 450L160 380L84 370L128 300L62 250L130 204L102 136L182 142L200 72L262 112Z" fill="url(#dot)" opacity=".55"/>
 <g fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"><path d="M262 440L252 548H218M338 440L348 548H382M110 330L44 372L70 436M492 330L556 300L552 214"/></g><path d="M552 214V176" stroke="${K}" stroke-width="13" stroke-linecap="round"/>
 ${eye(182)}${eye(418)}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${p}" stroke="${K}" stroke-width="66"/><path d="${p}" stroke="#b7571f" stroke-width="48"/><path d="${p}" stroke="#e58b3d" stroke-width="22" transform="translate(-4 -6)"/></g>
 <path d="M284 293Q296 270 304 254" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
 <path d="M268 366H332Q330 398 300 398T268 366Z" fill="#e5264e" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
 <g fill="#fff" stroke="${K}" stroke-width="4">${[[150,106,20],[208,122,-30],[92,190,10],[104,268,40],[158,360,-15],[232,412,30],[318,428,-20],[404,396,15],[478,310,-40],[508,214,20],[470,118,40],[396,116,-10]].map(([x,y,r])=>`<rect x="${x-8}" y="${y-6}" width="16" height="12" rx="3" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`}

// 3. 식빵 굽는 고양이, 블록 조립
function catloaf(){const S=17.5,V=new Map(),put=(x,y,z,c,f)=>V.set([x,y,z].join(),{x,y,z,c,f});
 const O='#e79a4b',D='#b86427',C='#ffe7bf';
 for(let x=0;x<10;x++)for(let y=0;y<14;y++)for(let z=0;z<7;z++){if((x==0||x==9)&&(z==6||y==0))continue;put(x,y,z,z==6&&y%4==1?D:z<1?C:(y%4==1&&(x==9||x==0)&&z>2)?D:O)}
 const face=['OOODDDDOOO','OOOODDOOOO','GGGGOOGGGG','GWKGGGGWKG','GWKGOOGWKG','GGGGPPGGGG','OCCCKKCCCO','.CKCCCCKC.','..CCKKCC..'];
 const fc={O,D,C,G:'#33405e',W:'#fff',K:'#2b1d1a',P:'#ff8c94'};
 for(let x=0;x<10;x++)for(let y=11;y<17;y++)for(let r=0;r<9;r++){const k=face[r][x];if(k=='.')continue;put(x,y,12-r,r==0&&(y%3==0)?D:r>5&&y>14?C:O,y==16?fc[k]:null)}
 for(const x0 of [0,7])for(const y of [13,14]){for(let i=0;i<3;i++)put(x0+i,y,13,O,i==1?'#ff9fa0':null);put(x0+1,y,14,D)}
 for(let i=0;i<6;i++)put(10,2+i,0,i>3?D:O);put(10,8,0,D);
 for(const x of [1,2,7,8])for(let y=14;y<20;y++){put(x,y,0,C);put(x,y,1,O)}
 const sh=(h,k)=>'#'+[1,3,5].map(i=>Math.round(Math.min(255,parseInt(h.slice(i,i+2),16)*k)).toString(16).padStart(2,'0')).join('');
 const P=(x,y,z)=>[(345+(x-y)*S*.866).toFixed(1),(236+(x+y)*S*.5-z*S).toFixed(1)];const has=(x,y,z)=>V.has([x,y,z].join());
 const poly=(a,c)=>`<path d="M${a.map(p=>p.join(' ')).join('L')}Z" fill="${c}" stroke="${sh(c,.9)}" stroke-width="1"/>`;
 let s='';[...V.values()].sort((a,b)=>(a.x+a.y+a.z)-(b.x+b.y+b.z)).forEach(({x,y,z,c,f})=>{
  if(!has(x,y,z+1)){s+=poly([P(x,y,z+1),P(x+1,y,z+1),P(x+1,y+1,z+1),P(x,y+1,z+1)],sh(c,1.08));const [cx,cy]=P(x+.5,y+.5,z+1);s+=`<ellipse cx="${cx}" cy="${cy-2}" rx="6" ry="3.6" fill="${sh(c,1.18)}" stroke="${sh(c,.85)}" stroke-width="1"/>`}
  if(!has(x,y+1,z))s+=poly([P(x,y+1,z+1),P(x+1,y+1,z+1),P(x+1,y+1,z),P(x,y+1,z)],f||c);
  if(!has(x+1,y,z))s+=poly([P(x+1,y,z+1),P(x+1,y+1,z+1),P(x+1,y+1,z),P(x+1,y,z)],sh(c,.76))});
 return `<path d="M${P(-1,-1,0).join(' ')}L${P(12,-1,0).join(' ')}L${P(12,21,0).join(' ')}L${P(-1,21,0).join(' ')}Z" fill="#8b7bd8"/>`+s}

// 4. 민화풍 호랑이 훈장님
function tiger(){const K='#231c18';const st=`stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
 return `<circle cx="478" cy="96" r="52" fill="#d9482f"/><path d="M-20 540Q90 420 150 500Q210 430 270 510Q350 420 420 505Q500 420 620 530V620H-20Z" fill="#5f9a86" ${st}/><path d="M-20 556Q110 500 190 556T360 556T620 550V620H-20Z" fill="#2f6f77"/>
 <path d="M168 346C110 380 74 470 66 540H534C526 470 490 380 432 346Z" fill="#fbf6ea" ${st}/><path d="M236 350L300 470L364 350" fill="#e9dfcb" ${st}/><path d="M300 470V540" ${st}/><path d="M232 462H368" stroke="#d9482f" stroke-width="16"/><path d="M322 464L340 522M336 464L366 512" stroke="#d9482f" stroke-width="11" stroke-linecap="round"/>
 <path d="M110 420Q160 440 176 500M490 420Q440 440 424 500" fill="none" ${st}/>
 <path d="M150 180C116 150 122 112 158 118Q188 124 196 152ZM450 180C484 150 478 112 442 118Q412 124 404 152Z" fill="#e8a23c" ${st}/>
 <path d="M300 128C420 128 474 190 468 268C462 350 390 392 300 392S138 350 132 268C126 190 180 128 300 128Z" fill="#e8a23c" ${st}/>
 <path d="M300 270C350 262 420 290 404 338C388 380 340 384 300 384S212 380 196 338C180 290 250 262 300 270Z" fill="#fbf6ea"/>
 <g fill="${K}"><path d="M136 250Q176 250 188 268Q166 272 134 272ZM138 302Q172 292 186 302Q170 316 146 324ZM464 250Q424 250 412 268Q434 272 466 272ZM462 302Q428 292 414 302Q430 316 454 324ZM292 168H308L304 208H296ZM262 172L274 170L284 204L276 206ZM338 172L326 170L316 204L324 206Z"/></g>
 <g ${st}><circle cx="240" cy="240" r="37" fill="#fff"/><circle cx="360" cy="240" r="37" fill="#fff"/><circle cx="240" cy="240" r="25" fill="#f3cf3f" stroke-width="4"/><circle cx="360" cy="240" r="25" fill="#f3cf3f" stroke-width="4"/></g><circle cx="250" cy="244" r="12" fill="${K}"/><circle cx="350" cy="244" r="12" fill="${K}"/>
 <path d="M196 200Q226 176 270 196M404 200Q374 176 330 196" fill="none" stroke="#fbf6ea" stroke-width="13" stroke-linecap="round"/>
 <path d="M274 282Q300 270 326 282Q318 306 300 308Q282 306 274 282Z" fill="#c8523f" ${st}/><path d="M300 308V324M238 326Q262 350 300 324Q338 350 362 326" fill="none" ${st}/><path d="M270 340L278 360L286 338ZM330 340L322 360L314 338Z" fill="#fff" stroke="${K}" stroke-width="4"/>
 <path d="M214 316L120 304M214 332L126 346M386 316L480 304M386 332L474 346" stroke="${K}" stroke-width="3.5"/>
 <path d="M288 386Q300 440 312 386" fill="#fbf6ea" ${st}/>
 <path d="M222 150L234 34Q300 18 366 34L378 150Z" fill="#2b2522" ${st}/><ellipse cx="300" cy="150" rx="222" ry="31" fill="#2b2522" fill-opacity=".86" ${st}/><path d="M222 141Q300 164 378 141L376 122Q300 142 224 122Z" fill="#111"/><g stroke="#6d6058" stroke-width="2"><path d="M100 152H500M130 139Q300 118 470 139M130 164Q300 186 470 164" fill="none"/></g>
 <path d="M152 168Q140 270 186 358M448 168Q460 270 414 358" fill="none" stroke="#d9482f" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/><path d="M152 168Q140 270 186 358M448 168Q460 270 414 358" fill="none" stroke="${K}" stroke-width="2"/>
 <g transform="rotate(24 470 420)"><rect x="446" y="236" width="48" height="236" rx="24" fill="#d58a3a" ${st}/><path d="M458 296L482 280M458 334L482 318M458 372L482 356" stroke="#ffe3aa" stroke-width="10" stroke-linecap="round"/></g>
 <path d="M404 446Q396 412 430 408Q470 402 474 438Q474 472 438 474Q410 474 404 446Z" fill="#e8a23c" ${st}/><path d="M424 412V430M442 408V428" ${st}/>`}

// 5. 오븐 속 불꽃, 네온
function flame(){const F='M300 74C318 146 404 172 424 262C436 236 434 214 428 196C484 252 500 330 470 398C442 462 378 492 300 492S158 462 130 398C102 326 130 262 170 222C172 250 182 268 196 278C192 196 268 158 300 74Z';
 const neon=(d,c,w=8)=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${c}" stroke-width="${w*2.6}" opacity=".5" filter="url(#ng)"/><path d="${d}" stroke="${c}" stroke-width="${w}"/><path d="${d}" stroke="#fff" stroke-width="${w*.35}" opacity=".9"/></g>`;
 return `<defs><filter id="ng" x="-20" y="-20" width="640" height="640" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="11"/></filter><radialGradient id="f1" cx=".5" cy=".78" r=".75"><stop offset="0" stop-color="#fff2a8"/><stop offset=".35" stop-color="#ffb02e"/><stop offset=".7" stop-color="#ff4e2b"/><stop offset="1" stop-color="#d3165e"/></radialGradient><radialGradient id="f2"><stop offset="0" stop-color="#ff6a2b" stop-opacity=".6"/><stop offset="1" stop-color="#ff6a2b" stop-opacity="0"/></radialGradient></defs>
 <circle cx="300" cy="320" r="290" fill="url(#f2)"/>
 ${neon('M70 40H530Q566 40 566 76V524Q566 560 530 560H70Q34 560 34 524V76Q34 40 70 40Z','#3de0ff',7)}
 <path d="${F}" fill="#ff5a2b" opacity=".8" filter="url(#ng)"/><path d="${F}" fill="url(#f1)"/><path d="M300 300C330 340 386 366 380 424C374 470 338 484 300 484S226 470 220 424C214 366 270 340 300 300Z" fill="#fff6c9" opacity=".7"/>
 <g fill="#3a0d22"><path d="M212 330Q214 300 246 304L276 322Q270 356 242 356Q216 354 212 330ZM388 330Q386 300 354 304L324 322Q330 356 358 356Q384 354 388 330Z"/><path d="M252 396Q300 414 352 386Q346 440 304 442Q266 442 252 396Z"/></g><circle cx="248" cy="330" r="8" fill="#fff"/><circle cx="352" cy="330" r="8" fill="#fff"/><path d="M268 401Q300 411 336 397L332 410Q302 420 273 413Z" fill="#fff"/>
 ${neon('M206 290L278 312M394 290L322 312','#ffe14d',8)}
 ${neon('M132 400Q84 396 88 334','#ff9b2e',12)}${neon('M468 400Q512 392 510 330','#ff9b2e',12)}
 ${neon('M62 236V196Q48 186 56 172Q88 160 120 172Q128 186 114 196V236Z','#ff5fc4',6)}${neon('M88 300V262','#ff5fc4',5)}
 ${neon('M526 160L492 226H522L496 296','#ffe14d',7)}
 ${neon('M110 526H490M150 526V506M220 526V506M300 526V506M380 526V506M450 526V506','#3de0ff',5)}`}

// 6. 펠트로 꿰맨 오븐장갑 인형
function mitt(){const M='M186 466V214C186 118 238 66 306 66C378 66 420 120 420 206V290C436 262 468 226 502 236C540 250 534 292 512 322L436 424Q422 442 422 466Z';
 return `<defs><filter id="ft" x="-30%" y="-30%" width="160%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .2 0 0 0 0 .08 0 0 0 0 .05 .9 0 0 0 -.33" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="t"/><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" result="w"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge><feDisplacementMap in="m" in2="w" scale="5" result="d"/><feDropShadow in="d" dx="4" dy="9" stdDeviation="6" flood-color="#3b2614" flood-opacity=".4"/></filter></defs>
 <g filter="url(#ft)"><path d="${M}" fill="#d9503f"/></g><path d="M203 440V214C203 130 248 83 306 83C368 83 403 130 403 206V332C446 306 470 246 498 253C524 262 518 290 499 314L424 414Q410 430 406 442" fill="none" stroke="#ffd9b0" stroke-width="5" stroke-dasharray="15 11" stroke-linecap="round"/>
 <g filter="url(#ft)"><path d="M168 446Q300 470 440 446L446 536Q300 562 162 536Z" fill="#f4e3c1"/><path d="M165 484Q300 508 443 484L444 506Q300 530 163 506Z" fill="#3f7f86"/></g>
 <g filter="url(#ft)"><path d="M212 236Q210 176 262 180Q300 184 304 190Q308 184 346 180Q398 176 394 236Q392 330 304 332T212 236Z" fill="#f8d9b0"/></g>
 ${[[258,236,-8],[350,236,10]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><g filter="url(#ft)"><circle r="25" fill="#2f3b4c"/></g><circle r="17" fill="none" stroke="#5a6b82" stroke-width="3"/><g fill="#f8d9b0"><circle cx="-6" cy="-6" r="3.4"/><circle cx="6" cy="-6" r="3.4"/><circle cx="-6" cy="6" r="3.4"/><circle cx="6" cy="6" r="3.4"/></g><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#f8d9b0" stroke-width="3"/></g>`).join('')}
 <g filter="url(#ft)"><path d="M304 270C292 252 262 262 244 278Q232 288 222 280Q228 308 262 306Q294 304 304 286Q314 304 346 306Q380 308 386 280Q376 288 364 278C346 262 316 252 304 270Z" fill="#7a4a2c"/></g><path d="M286 316Q304 328 322 316" fill="none" stroke="#9c3b30" stroke-width="6" stroke-linecap="round"/>
 <g filter="url(#ft)"><path d="M206 128Q194 88 224 78Q226 46 264 50Q292 20 328 44Q370 34 380 66Q414 80 398 128Q300 146 206 128Z" fill="#fffaf0"/><path d="M208 118Q300 138 397 118L394 154Q302 172 212 154Z" fill="#f0e6d3"/></g>
 <g filter="url(#ft)"><path d="M214 362L278 354L284 418L220 426Z" fill="#f2b63d"/></g><path d="M222 369L271 363L276 411L227 417Z" fill="none" stroke="#7a4a2c" stroke-width="4" stroke-dasharray="8 7"/><path d="M236 384L262 381M249 383L253 404" stroke="#7a4a2c" stroke-width="7" stroke-linecap="round"/>
 <g transform="rotate(18 520 250)" filter="url(#ft)"><rect x="508" y="112" width="22" height="196" rx="10" fill="#c99257"/><ellipse cx="519" cy="102" rx="27" ry="38" fill="#c99257"/></g><g filter="url(#ft)"><path d="M470 262C486 238 526 232 532 262C536 290 516 312 500 324Q476 300 470 262Z" fill="#d9503f"/></g>`}

const C=[['fish-bread','종이공예 붕어빵 쌤',fish,'#f3a68c'],['pretzel','팝아트 프레첼 쌤',pretzel,'#35c3f0'],['cat-loaf','식빵 굽는 고양이 쌤',catloaf,'#c9c1f5'],['tiger','호랑이 훈장 빵쌤',tiger,'#efe2c4'],['flame','오븐 속 불꽃 쌤',flame,'#17102b'],['mitt','오븐장갑 인형 쌤',mitt,'#b9d8c2']];
(async()=>{
 for(const [id,,f] of C)fs.writeFileSync(`${out}/${id}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">${f()}</svg>`);
 const html=`<!doctype html><meta charset=utf8><style>body{margin:0;width:1500px;display:grid;grid-template-columns:repeat(3,1fr);font-family:"Noto Sans KR",sans-serif;color:#2a2230}section{text-align:center}h2{font-size:32px;margin:26px 0 14px}svg{display:block;width:100%}</style>`+C.map(([id,n,f,bg],i)=>`<section style="background:${bg};${id==='flame'?'color:#fff':''}"><h2>${i+1}. ${n}</h2><svg viewBox="0 0 600 600">${f()}</svg></section>`).join('');
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:800},deviceScaleFactor:2});
 await p.setContent(html);await p.screenshot({path:`${out}/sheet.png`,fullPage:true});await b.close();
})();
