// 캐릭터 시안 생성: node characters/build.cjs
const fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const INK='#43302b';
// 표정: 기본 basic / 신남 happy / 놀람 wow
function face(x,y,gap,mood,blush){
  const L=x-gap,R=x+gap;
  const line=(d,w=8)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eye=(cx,r)=>`<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r*1.18}" fill="${INK}"/><circle cx="${cx+r*.3}" cy="${y-r*.45}" r="${r*.36}" fill="#fff"/><circle cx="${cx-r*.35}" cy="${y+r*.45}" r="${r*.16}" fill="#fff"/>`;
  const eyes=mood==='happy'?line(`M${L-17} ${y+7}Q${L} ${y-19} ${L+17} ${y+7}`)+line(`M${R-17} ${y+7}Q${R} ${y-19} ${R+17} ${y+7}`)
    :mood==='wow'?eye(L,20)+eye(R,20)+line(`M${L-13} ${y-42}q12 -10 25 -5`,6)+line(`M${R+13} ${y-42}q-12 -10 -25 -5`,6)
    :eye(L,16)+eye(R,16);
  const m=y+31;
  const mouth=mood==='happy'?`<path d="M${x-21} ${m-4}H${x+21}Q${x+20} ${m+27} ${x} ${m+27}T${x-21} ${m-4}Z" fill="#8d3440" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="${x}" cy="${m+18}" rx="11" ry="6" fill="#ff8d93"/>`
    :mood==='wow'?`<ellipse cx="${x}" cy="${m+10}" rx="10" ry="13" fill="#8d3440" stroke="${INK}" stroke-width="6"/>`
    :line(`M${x-16} ${m}Q${x-8} ${m+12} ${x} ${m}Q${x+8} ${m+12} ${x+16} ${m}`,6);
  const b=`<g fill="${blush}" opacity=".75"><ellipse cx="${L-30}" cy="${y+27}" rx="18" ry="11"/><ellipse cx="${R+30}" cy="${y+27}" rx="18" ry="11"/></g>`;
  return `<g id="face">${b}<g id="eyes">${eyes}</g><g id="mouth">${mouth}</g></g>`;
}
const shadow='<ellipse id="shadow" cx="300" cy="553" rx="120" ry="14" fill="#43302b" opacity=".13"/>';
// 팔: 어깨에서 뻗음. deg 0 = 아래. 손에 든 물건(item)은 화면 기준 tilt 각도로 세움
const arm=(id,x,deg,sleeve,hand,item='',tilt=20)=>`<g id="${id}" transform="rotate(${deg} ${x} 408)"><path d="M${x} 408v44" stroke="${sleeve}" stroke-width="42" stroke-linecap="round"/>${item?`<g id="item" transform="translate(${x} 478) rotate(${tilt-deg})">${item}</g>`:''}<circle cx="${x}" cy="478" r="20" fill="${hand}"/></g>`;
const pose=m=>m==='happy'?[122,-122]:m==='wow'?[92,-92]:[28,-100];
const legs=(leg,shoe)=>`<g id="legs"><path d="M268 490V535M332 490V535" stroke="${leg}" stroke-width="30"/><path d="M285 552H232Q230 526 262 526H285ZM315 552H368Q370 526 338 526H315Z" fill="${shoe}" stroke="${shoe}" stroke-width="6" stroke-linejoin="round"/></g>`;
const torso=c=>`<path id="body" d="M245 355H355Q392 372 398 485Q398 508 375 508H225Q202 508 202 485Q208 372 245 355Z" fill="${c}"/>`;
const glasses=(x,y,gap,r,c)=>`<g id="glasses" fill="#fff" fill-opacity=".28" stroke="${c}" stroke-width="7"><circle cx="${x-gap}" cy="${y}" r="${r}"/><circle cx="${x+gap}" cy="${y}" r="${r}"/><path d="M${x-gap+r} ${y-4}Q${x} ${y-15} ${x+gap-r} ${y-4}" fill="none"/></g>`;
const pointer='<path d="M0 30V-150" stroke="#8b5a3c" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-152" r="11" fill="#ff6f61"/>';
const pencil='<path d="M-14 45V-95L0 -128L14 -95V45Z" fill="#ffd9a8"/><path d="M-14 45H14V-95H-14Z" fill="#4fb39a"/><path d="M-5 45H5V-95H-5Z" fill="#6fcbb3"/><path d="M-6 -114L0 -128L6 -114Z" fill="#43302b"/><rect x="-14" y="38" width="28" height="20" rx="7" fill="#ff9d94"/>';
const baguette='<rect x="-21" y="-145" width="42" height="195" rx="21" fill="#d98f45"/><g stroke="#ffe2ab" stroke-width="9" stroke-linecap="round"><path d="M-9 -108L9 -120M-9 -74L9 -86M-9 -40L9 -52M-9 28L9 16"/></g>';

function toast(m){const [l,r]=pose(m),sl='#3f7fc4',h='#f3c27c';
 const slice='M180 368Q158 368 158 346V238C118 222 122 122 208 108Q300 92 392 108C478 122 482 222 442 238V346Q442 368 420 368Z';
 return shadow+legs('#f3c27c','#5a3d33')+torso('#5a9be0')+`<path d="M262 355L300 398L338 355Z" fill="#fff"/><path d="M290 384H310L306 400L316 452L300 470L284 452L294 400Z" fill="#ff6f61"/>`+`
 <g id="head"><path d="${slice}" fill="#d38a43"/><path d="${slice}" transform="translate(300 236) scale(.88) translate(-300 -236)" fill="#fff0cd"/>
 <g fill="#f3d9a4"><circle cx="205" cy="160" r="6"/><circle cx="392" cy="172" r="7"/><circle cx="376" cy="148" r="4"/><circle cx="198" cy="334" r="5"/><circle cx="398" cy="328" r="6"/></g>
 <g id="butter"><path d="M244 103Q238 134 254 134T270 118Q276 112 284 120Q288 156 303 156T320 122Q340 112 356 101Z" fill="#ffd84f"/><path d="M240 73L330 56Q340 54 342 64L349 96Q350 106 340 107L250 111Q240 111 238 101L232 84Q231 75 240 73Z" fill="#ffe27a"/><path d="M252 85L300 76" stroke="#fff6cf" stroke-width="8" stroke-linecap="round"/></g>
 ${glasses(300,238,62,34,'#5a3d33')}${face(300,238,62,m,'#ffa596')}</g>`+arm('armL',220,l,sl,h)+arm('armR',380,r,sl,h,m==='basic'?pointer:'')}

function bun(m){const [l,r]=pose(m),sl='#e9b93f',h='#eeb068';
 return shadow+legs('#eeb068','#4b7f6f')+torso('#fff7e8')+`<path d="M245 355Q208 372 202 485Q202 508 225 508H278Q284 420 262 355ZM355 355Q392 372 398 485Q398 508 375 508H322Q316 420 338 355Z" fill="#ffd05c"/>`+`
 <g id="bow" fill="#4fb39a"><path d="M300 388L262 368Q254 388 262 408ZM300 388L338 368Q346 388 338 408Z" stroke="#4fb39a" stroke-width="7" stroke-linejoin="round"/><circle cx="300" cy="388" r="11" fill="#358a75"/></g>
 <g id="head"><path d="M300 92C405 92 462 165 462 252C462 335 398 370 300 370S138 335 138 252C138 165 195 92 300 92Z" fill="#f6c583"/>
 <path d="M300 92C405 92 462 165 462 250C448 205 418 212 392 196C362 178 334 186 300 186S238 178 208 196C182 212 152 205 138 250C138 165 195 92 300 92Z" fill="#c97a35"/>
 <path d="M190 158Q212 128 244 118" fill="none" stroke="#eab071" stroke-width="13" stroke-linecap="round"/>
 <g fill="#43302b">${[[270,138,-20],[300,122,10],[331,140,25],[288,160,40],[318,164,-30]].map(([x,y,q])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="8" transform="rotate(${q} ${x} ${y})"/>`).join('')}</g>
 ${face(300,268,70,m,'#ff9c86')}</g>`+arm('armL',220,l,sl,h)+arm('armR',380,r,sl,h,m==='basic'?pencil:'')}

function beret(m){const [l,r]=pose(m),s='#ffd3b3',sl='#8fb8d9';
 return shadow+legs('#6f86b8','#5a3d33')+torso('#a9cce6')+`<path d="M250 402H350L356 420Q392 440 394 486Q394 508 375 508H225Q206 508 206 486Q208 440 244 420Z" fill="#e8806f"/><path d="M256 402L250 358M344 402L350 358" stroke="#e8806f" stroke-width="14"/><path d="M268 446H332V466Q332 486 312 486H288Q268 486 268 466Z" fill="#f7a698"/>`+`
 <g id="head"><path d="M300 98C408 98 462 165 462 255C462 312 455 352 432 362Q400 374 384 352H216Q200 374 168 362C145 352 138 312 138 255C138 165 192 98 300 98Z" fill="#6b4437"/>
 <path d="M300 130C390 130 432 190 432 250C432 325 372 362 300 362S168 325 168 250C168 190 210 130 300 130Z" fill="${s}"/>
 <path d="M166 256C160 170 215 120 300 120S440 170 434 256C420 236 408 214 402 192C360 208 300 206 258 184C240 206 200 226 166 256Z" fill="#6b4437"/>
 <g id="croissant" transform="translate(312 104) rotate(7)"><path d="M-128 40C-146 30 -138 -4 -112 -20C-84 -58 -36 -72 0 -72S84 -58 112 -20C138 -4 146 30 128 40C108 44 94 22 72 18Q36 10 0 10T-72 18C-94 22 -108 44 -128 40Z" fill="#dc9145"/>
 <path d="M-44 -63Q-10 -76 44 -63Q30 -26 34 12Q0 8 -34 12Q-30 -26 -44 -63Z" fill="#eeb068"/><path d="M-104 -28Q-84 -6 -82 20M104 -28Q84 -6 82 20" fill="none" stroke="#b56d2d" stroke-width="7" stroke-linecap="round"/><path d="M-20 -54Q0 -59 20 -54" fill="none" stroke="#ffdca6" stroke-width="8" stroke-linecap="round"/></g>
 ${face(300,268,64,m,'#ffa596')}</g>`+arm('armL',220,l,sl,s)+arm('armR',380,r,sl,s,m==='basic'?baguette:'')}

// ── v2: 블로그의 기존 빵쌤(식빵 로고, 가르마, 안경, 겨자색 조끼, 손동작)을 이어받은 버전
const HAIR='#5f3d31',SHIRT='#cfd8e1',SLEEVE='#bac6d2',VEST='#d6a64c',RIB='#b98836';
const outfit=torso(VEST)+`<path d="M250 355H350L300 432Z" fill="${SHIRT}"/><path d="M247 357L300 437L353 357" fill="none" stroke="${RIB}" stroke-width="10" stroke-linejoin="round"/><path d="M262 352L284 398L300 376L316 398L338 352Z" fill="#eef2f6"/>
 <path d="M203 482Q202 508 225 508H375Q398 508 397 482Z" fill="${RIB}"/>
 <g id="badge" transform="translate(350 446)"><path d="M-19 20V0C-28 -5 -25 -21 -12 -21H12C25 -21 28 -5 19 0V20Q19 24 15 24H-15Q-19 24 -19 20Z" fill="${HAIR}"/><path d="M-8 -9H8M0 -9V12" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
const shaka=c=>`<path d="M0 0L-3 -38M0 0L-38 -4" stroke="${c}" stroke-width="16" stroke-linecap="round"/>`;
const pose2=m=>m==='basic'?[100,-100]:pose(m);
const arms2=(m,hand)=>{const [l,r]=pose2(m);return arm('armL',216,l,SLEEVE,hand,m==='basic'?shaka(hand):'',8)+arm('armR',384,r,SLEEVE,hand,m==='basic'?pencil:'')};

function breadSsaem(m){const h='#f0bd78';
 const slice='M180 368Q158 368 158 346V238C118 222 122 122 208 108Q300 92 392 108C478 122 482 222 442 238V346Q442 368 420 368Z';
 return shadow+legs('#7d6a5c','#4a3028')+outfit+`<g id="head"><path d="${slice}" fill="#c98544"/><path d="${slice}" transform="translate(300 236) scale(.88) translate(-300 -236)" fill="#fff0cd"/>
 <g fill="#f3d9a4"><circle cx="198" cy="332" r="6"/><circle cx="215" cy="347" r="4"/><circle cx="399" cy="326" r="7"/></g>
 <path id="hair" d="M157 236C117 220 122 122 208 108Q300 92 392 108C478 122 483 220 443 236C441 204 420 186 394 180C350 172 318 152 306 128C288 160 246 178 206 184C180 190 160 206 157 236Z" fill="${HAIR}"/>
 <path d="M186 148Q204 130 230 126" fill="none" stroke="#8d6250" stroke-width="10" stroke-linecap="round"/>
 ${glasses(300,248,62,36,'#8a8f98')}${face(300,248,62,m,'#ffa596')}</g>`+arms2(m,h)}

function humanSsaem(m){const k='#ffd3b3';
 return shadow+legs('#7d6a5c','#4a3028')+outfit+`<g id="head"><g fill="${k}"><circle cx="146" cy="262" r="26"/><circle cx="454" cy="262" r="26"/></g><g fill="#f5b591"><circle cx="146" cy="262" r="12"/><circle cx="454" cy="262" r="12"/></g>
 <path d="M300 100C405 100 452 165 452 248C452 328 392 368 300 368S148 328 148 248C148 165 195 100 300 100Z" fill="${k}"/>
 <path id="hair" d="M146 250C130 150 190 84 286 90Q298 80 316 90C412 86 470 150 454 250C444 214 424 194 396 184C352 174 320 156 306 130C288 162 246 178 204 186C176 194 156 214 146 250Z" fill="${HAIR}"/>
 <path d="M192 146Q212 122 244 116" fill="none" stroke="#8d6250" stroke-width="11" stroke-linecap="round"/>
 ${glasses(300,256,64,37,'#8a8f98')}${face(300,256,64,m,'#ffa596')}</g>`+arms2(m,k)}

const SETS={
 drafts:[['toast','식빵 빵쌤',toast,'#d6ecdf'],['bun','단팥빵 빵쌤',bun,'#dbe5fa'],['croissant-beret','크루아상 모자 빵쌤',beret,'#ffe3d3']],
 v2:[['bread-ssaem','식빵 빵쌤',breadSsaem,'#d9ecdf'],['human-ssaem','사람 빵쌤',humanSsaem,'#dde6f7']],
};
const M=['basic','happy','wow'];
const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">${b}</svg>`;
(async()=>{
 const b=await chromium.launch();
 for(const [set,C] of Object.entries(SETS)){const out=path.join(__dirname,set);
 for(const [id,,f] of C)for(const m of M)fs.writeFileSync(`${out}/${id}-${m}.svg`,svg(f(m)));
 const html=`<!doctype html><meta charset=utf8><style>*{box-sizing:border-box}body{margin:0;width:1500px;display:flex;font-family:"Noto Sans CJK KR","Noto Sans KR",sans-serif;color:${INK}}section{flex:1;padding:36px 24px 30px;text-align:center}h2{font-size:34px;margin:0 0 8px}svg{display:block;width:100%}.s{display:flex}.s>*{width:50%}</style>`+C.map(([,n,f,bg],i)=>`<section style="background:${bg}"><h2>${i+1}. ${n}</h2>${svg(f('basic'))}<div class=s>${svg(f('happy'))}${svg(f('wow'))}</div></section>`).join('');
 const p=await b.newPage({viewport:{width:1500,height:800},deviceScaleFactor:2});
 await p.setContent(html);await p.screenshot({path:`${out}/sheet.png`,fullPage:true});await p.close();}
 await b.close();
})();
