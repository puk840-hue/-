// 인사 쇼츠 (1080x1920, 30fps). 실행: NODE_PATH=$(npm root -g) node make.cjs [--sheet]
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync:x}=require('child_process');
const {draw}=require('../../characters/ssaem/draw.cjs'),{chromium}=require('playwright');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'shorts-'));x('python3',[path.join(__dirname,'sound.py'),`${TMP}/s.wav`,`${TMP}/t.json`]);
const Q=JSON.parse(fs.readFileSync(`${TMP}/t.json`)),{T1,T2,T3,END}=Q; // 동작이 바뀌는 순간은 목소리 길이에서 나옴
const FPS=30,N=Math.round(END*FPS),W=1080,H=1920;
const font=fs.readFileSync(path.join(__dirname,'../../characters/ssaem/font/jua-korean-400-normal.woff2')).toString('base64');
const cl=v=>Math.max(0,Math.min(1,v)),mix=(a,b,k)=>a+(b-a)*k,S=(t,f,p=0)=>Math.sin((t*f+p)*Math.PI*2),ease=k=>{k=cl(k);return k*k*(3-2*k)},back=k=>{k=cl(k);return 1+2.7*(k-1)**3+1.7*(k-1)**2};
const bump=(t,a,d)=>t>a&&t<a+d?Math.sin((t-a)/d*Math.PI):0,blink=(t,...at)=>1-Math.max(0,...at.map(a=>1-Math.abs(t-a)/.09));
// 자막: [시작, 끝, 줄들]
const LINES=[['안녕하세요!','배움메이커 빵쌤입니다'],['오늘은 뭘','만들어 볼까요?'],['좋은 생각이 났어요!']].map((l,i)=>[Q.lines[i].at,[T1,T2,T3][i]-.1,l,Q.lines[i]]);
const loud=t=>{for(const {at,env} of Q.lines){const k=Math.floor((t-at)*30);if(k>=0&&k<env.length)return env[k]}return -1};
// 두 장면(1/15초)마다 목소리 크기로 입 모양을 고름
const lips=t=>{const q=Math.floor(t*15+1e-6)/15+.001,v=Math.max(loud(q),loud(q+1/30));return v<0?null:v<.09?'smile':v<.3?'small':v<.62?'talk':'open'};
function pose(t){
 const swap=Math.max(...[T1,T2,T3].map(a=>1-Math.abs(t-a)/.13),0),b={sq:1-.07*ease(swap),breath:1.5*S(t,.75),curl:4*S(t,.5)};
 const lid=blink(t,.98,2.4,T1,T1+1.1,T2,T2+.95,T3),m=lips(t);
 if(t<1){const h=(t/.95*2)%1,air=t<.95?Math.sin(h*Math.PI):0;return {...b,L:[mix(70,96,air),mix(112,138,air)],R:[mix(70,96,air),mix(112,138,air)],mouth:'open',eyes:'happy',brow:'up',tilt:3,dy:-95*air,sq:1-.06*(t<.95?Math.max(0,1-Math.min(h,1-h)/.13):bump(t,.9,.2)),curl:-14*air}}
 if(t<T1)return {...b,L:[78+4*S(t,2),118+16*S(t,2)],handL:'palm',R:[27+2*S(t,1),6,38,34],mouth:m||'open',brow:'up',tilt:-1+2.5*S(t,1),lid,fx:t>1.1?'bang':'',fxs:Math.max(.001,back((t-1.1)/.25)),sq:b.sq-.05*bump(t,1,.18)};
 if(t<T2)return {...b,L:[50,-58,38,24],R:[10,-150,44,53],handR:'point',mouth:m||'side',brow:'quirk',look:[4,-5+2*S(t,.6)],tilt:2+1.8*S(t,.6),lid,fx:'question',fxs:Math.max(.001,back((t-T1-.1)/.25))};
 if(t<T3){const j=bump(t,T2+.08,.4);return {...b,L:[49,-52,39,27],R:[76,146+4*S(t,1.5)],handR:'point',rotR:28+5*S(t,1.5,-.1),mouth:m||'open',brow:'up',look:[1,-2],tilt:-2+1.6*S(t,.8),lid,dy:-34*j,curl:b.curl-13*j,fx:'bulb',fxs:Math.max(.001,back((t-T2-.12)/.28)*(1+.05*S(t,2)))}}
 const h=((t-T3)*1.9)%1,hop=t<T3+3/1.9,j=hop?Math.sin(h*Math.PI):0;
 if(hop)return {...b,L:[mix(74,96,j),mix(120,140,j)],R:[mix(74,96,j),mix(120,140,j)],mouth:'open',eyes:'happy',brow:'up',fx:'sparkle',tilt:3*S(t,.95),dy:-34*j,sq:1-.055*Math.max(0,1-Math.min(h,1-h)/.14),curl:mix(10,-12,j),fxs:1+.07*S(t,2)};
 return {...b,L:[84,132+4*S(t,1)],R:[84,132+4*S(t,1)],mouth:'open',eyes:'happy',brow:'up',fx:'sparkle',tilt:2*S(t,.8),fxs:1+.07*S(t,2)};
}
// 칠판 글씨: 한 글자씩 분필로 적히듯 나타남
function words(t){
 for(const [a,b,ls,v] of LINES)if(t>=a&&t<b+.2){
  const out=1-ease((t-b)/.18),big=ls.length>1?[118,92]:[104];let n=0;const one=ls.length===1;
  return `<g opacity="${out}">`+ls.map((l,i)=>`<text x="540" y="${one?556:492+i*138}" font-size="${ls[1]==='만들어 볼까요?'?116:big[i]}" text-anchor="middle" fill="${i===0&&!one&&ls[0]!=='오늘은 뭘'?'#ffd75e':'#fffdf3'}">${[...l].map(c=>{const len=ls.join('').length,at=v.gap?(i?v.gap+(n++-ls[0].length)*(v.dur-v.gap-.25)/ls[1].length:n++*(v.gap-.6)/ls[0].length):n++*(v.dur-.3)/len,k=cl((t-a-Math.max(0,at)+.06)/.12);return `<tspan opacity="${k}">${c}</tspan>`}).join('')}</text>`).join('')+'</g>'}
 if(t>=T3+.1){const k=back((t-T3-.1)/.4),u=ease((t-T3-.55)/.4);
  return `<g transform="translate(540 512) scale(${Math.max(.001,k)})"><text y="-62" font-size="66" text-anchor="middle" fill="#fffdf3">배움메이커</text><text y="104" font-size="190" text-anchor="middle" fill="#ffd75e">빵쌤</text></g><path d="M330 664Q540 640 750 662" fill="none" stroke="#fffdf3" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="${u} 2" opacity="${u>0?.9:0}"/>`}
 return ''}
const COL=['#ffcb3f','#ef5350','#4a78cc','#f7918f','#23906c'];
const confetti=t=>{const s=t-T3-.1;if(s<0)return '';return Array.from({length:44},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)},side=i%2?1:-1,x0=540+side*560,vx=-side*(260+r(1)*760),vy=-(900+r(2)*900),X=x0+vx*s*(1-.12*s),Y=1150+vy*s+720*s*s;return Y>1960?'':`<rect x="-15" y="-10" width="30" height="20" rx="3" fill="${COL[i%5]}" transform="translate(${X} ${Y}) rotate(${r(3)*360+s*(200+r(4)*300)}) scale(1 ${Math.cos(s*(5+r(5)*6))})"/>`}).join('')};
// 배경은 위 210px, 아래 380px, 오른쪽 가장자리에 중요한 것을 두지 않음 (쇼츠 버튼·제목 자리)
const ROOM=`<rect width="1080" height="1920" fill="#dceefe"/><path d="M0 1370H1080V1920H0Z" fill="#f3d9a6"/><path d="M0 1370H1080V1402H0Z" fill="#fff8e6"/><path d="M0 1402H1080" stroke="#dcb978" stroke-width="6"/><path d="M0 1530H1080M0 1690H1080M260 1402V1530M760 1402V1530M480 1530V1690M960 1530V1690M180 1690V1920M690 1690V1920" stroke="#e6c68c" stroke-width="6"/>
<rect x="66" y="268" width="948" height="530" rx="34" fill="#a9681f"/><rect x="66" y="260" width="948" height="526" rx="34" fill="#c98a3d"/><rect x="98" y="292" width="884" height="462" rx="16" fill="#1f6d53"/><path d="M130 330Q400 300 640 330M700 716Q850 700 950 720" stroke="#fff" stroke-opacity=".07" stroke-width="26" stroke-linecap="round" fill="none"/>
<rect x="700" y="770" width="70" height="17" rx="8" fill="#fffdf3"/><rect x="782" y="770" width="54" height="17" rx="8" fill="#ffd75e"/><rect x="190" y="756" width="118" height="32" rx="8" fill="#5a3422"/><rect x="190" y="776" width="118" height="14" rx="6" fill="#f7918f"/>`;
function frame(i){const t=i/FPS,x=t<.95?mix(-720,0,1-(1-t/.95)**1.4):0,s=1.62;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Jua">${ROOM}${words(t)}<g transform="translate(${540-300*s+x} ${1505-556*s}) scale(${s})">${draw(pose(t))}</g>${confetti(t)}</svg>`}
(async()=>{
 const b=await chromium.launch(),dir=TMP,sheet=process.argv.includes('--sheet');
 const list=sheet?[...Array(20).keys()].map(k=>Math.round((k+.5)*N/20)):[...Array(N).keys()];
 await Promise.all([0,1,2,3].map(async w=>{const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:sheet?.2:1});
  await p.setContent(`<style>@font-face{font-family:Jua;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block}</style><div id=a style="font-family:Jua">빵쌤</div>`);await p.evaluate(()=>document.fonts.ready);
  for(let q=w;q<list.length;q+=4){await p.evaluate(h=>{document.getElementById('a').innerHTML=h},frame(list[q]));await p.screenshot({path:`${dir}/${String(q).padStart(4,'0')}.jpg`,quality:95,type:'jpeg'})}}));
 await b.close();
 if(sheet){x('ffmpeg',['-loglevel','error','-y','-i',`${dir}/%04d.jpg`,'-vf','tile=10x2','-frames:v','1',process.argv.at(-1)]);return}
 const v=['-loglevel','error','-y','-framerate','30','-i',`${dir}/%04d.jpg`],enc=['-c:v','libx264','-crf','17','-preset','medium','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart'];
 x('ffmpeg',[...v,...enc,path.join(__dirname,'hello-silent.mp4')]);
 x('ffmpeg',['-loglevel','error','-y','-i',path.join(__dirname,'hello-silent.mp4'),'-i',`${dir}/s.wav`,'-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.join(__dirname,'hello.mp4')]);
 fs.rmSync(dir,{recursive:true});
})();
