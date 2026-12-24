// 새 캐릭터 공개 릴스 (1080x1920, 30fps). 실행: NODE_PATH=$(npm root -g) node make.cjs [--sheet 파일]
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync:x0}=require('child_process');
const SC=require('./scenes.cjs');
const x=(c,a)=>x0(c,a,{stdio:['ignore','inherit','inherit']});
const {draw,POSES}=require('../../characters/ssaem/draw.cjs'),{chromium}=require('playwright');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'reel-'));x('python3',[path.join(__dirname,'sound.py'),`${TMP}/s.wav`,`${TMP}/t.json`]);
const Q=JSON.parse(fs.readFileSync(`${TMP}/t.json`)),{C,END,cue}=Q,FPS=30,N=Math.round(END*FPS),W=1080,H=1920;
const font=fs.readFileSync(path.join(__dirname,'../../characters/ssaem/font/jua-korean-400-normal.woff2')).toString('base64');
const cl=v=>Math.max(0,Math.min(1,v)),mix=(a,b,k)=>a+(b-a)*k,S=(t,f,p=0)=>Math.sin((t*f+p)*Math.PI*2),ease=k=>{k=cl(k);return k*k*(3-2*k)},back=k=>{k=cl(k);return 1+2.7*(k-1)**3+1.7*(k-1)**2};
const blink=(t,...at)=>1-Math.max(0,...at.map(a=>1-Math.abs(t-a)/.09)),since=(t,a)=>Math.floor([...a].filter(v=>t>=v).length)-1;
const loud=t=>{for(const {at,env} of Q.lines){const k=Math.floor((t-at)*30);if(k>=0&&k<env.length)return env[k]}return -1};
const lips=t=>{const q=Math.floor(t*15+1e-6)/15+.001,v=Math.max(loud(q),loud(q+1/30));return v<0?null:v<.09?'smile':v<.3?'small':v<.62?'talk':'open'};
let gid=0;const chr=(p,cx,feet,s,extra='')=>{const g='g'+(++gid);return `<g transform="translate(${cx-296*s} ${feet-556*s}) scale(${s})" ${extra}>${draw(p).replace(/(id="|url\(#)([mc]\d+)/g,'$1'+g+'$2')}</g>`};
const INK='#4a2a1c';
// 큰 자막: 흰 테두리를 두른 글씨가 톡 튀어나옴
const cap=(lines,t,at,{y=330,size=[104,104],fill=[INK,'#c2571a'],out='#fffdf3'}={})=>{const k=back((t-at)/.28);return k<=0?'':`<g transform="translate(540 ${y}) scale(${Math.max(.001,mix(.6,1,k))})" opacity="${cl((t-at)/.08)}" text-anchor="middle" stroke="${out}" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${lines.map((l,i)=>`<text y="${i*128}" font-size="${size[i]}" fill="${fill[i%fill.length]}">${l}</text>`).join('')}</g>`};
const rays=(cx,cy,c,t)=>`<g transform="translate(${cx} ${cy}) rotate(${t*9})">${Array.from({length:12},(_,i)=>`<path d="M0 0L-230 -1900H230Z" transform="rotate(${i*30})" fill="${c}"/>`).join('')}</g>`;
const bg=c=>`<rect width="${W}" height="${H}" fill="${c}"/>`;
const floor=(y,c,l)=>`<path d="M0 ${y}H1080V1920H0Z" fill="${c}"/><path d="M0 ${y}H1080" stroke="${l}" stroke-width="8"/>`;
const COL=['#ffcb3f','#ef5350','#4a78cc','#f7918f','#23906c','#fffdf3'];
const confetti=(t,at,n=60)=>{const s=t-at;if(s<0||s>3.2)return '';return Array.from({length:n},(_,i)=>{const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v)},side=i%2?1:-1,X=540+side*560-side*(240+r(1)*800)*s*(1-.12*s),Y=1250-(950+r(2)*950)*s+720*s*s;return Y>1960?'':`<rect x="-15" y="-10" width="30" height="20" rx="4" fill="${COL[i%6]}" transform="translate(${X} ${Y}) rotate(${r(3)*360+s*(200+r(4)*300)}) scale(1 ${Math.cos(s*(5+r(5)*6))})"/>`}).join('')};
const pill=(txt,x,y,k,c='#fffdf3',s=1)=>k<=0?'':`<g transform="translate(${x} ${y}) scale(${Math.max(.001,back(k))*s})"><rect x="${-(txt.length*34+48)}" y="-62" width="${txt.length*68+96}" height="124" rx="62" fill="${c}" stroke="${INK}" stroke-width="8"/><text y="25" font-size="74" text-anchor="middle" fill="${INK}">${txt}</text></g>`;

function hook(t){ // 실루엣: 누굴까?
 const near=cl((t-(C[1]-.9))/.9),sh=near*9,p={L:[80,118+3*S(t,1)],R:[80,118+3*S(t,1)],mouth:'open',curl:10*S(t,1.4),dy:-14*Math.abs(S(t,1.1)),tilt:3*S(t,.7)};
 const s=1.62+.12*ease(near);return bg('#f4b041')+rays(540,1050,'#f9c56a',t*2)+`<circle cx="540" cy="1060" r="${470+14*S(t,1)+60*near}" fill="#fff3cf"/>`
 +`<g filter="url(#sil)">${chr(p,540+sh*S(t,11),1500,s)}</g><g transform="translate(540 1010) rotate(${8*S(t,.9)}) scale(${1+.08*S(t,1.8)})"><text y="95" font-size="290" text-anchor="middle" fill="#ffd75e">?</text></g>`
 +cap(['빵쌤의 새로운','캐릭터가 나왔어요!'],t+.4,0,{size:[96,112]})}
function reveal(t){
 const a=C[1],k=back((t-a)/.42),j=t<a+.55?Math.sin(cl((t-a-.08)/.45)*Math.PI):0,wave=t>Q.lines[1].at+.95,m=lips(t);
 const p=wave?{L:[78+4*S(t,2),118+16*S(t,2)],handL:'palm',R:[27,6,38,34],mouth:m||'open',brow:'up',lid:blink(t,a+1.05,a+2.2),tilt:-1+2.5*S(t,1),curl:5*S(t,1)}
  :{L:[mix(74,96,j),mix(120,140,j)],R:[mix(74,96,j),mix(120,140,j)],mouth:m||'open',eyes:'happy',brow:'up',tilt:2*S(t,1),dy:-60*j,curl:-14*j};
 return bg('#cfe6fb')+rays(540,1050,'#dff0ff',t)+floor(1420,'#f3d9a6','#dcb978')+chr(p,540,1540,1.75*Math.max(.05,mix(.55,1,k)))+confetti(t,a+.02,76)
 +(wave?cap(['안녕하세요!','빵쌤이에요'],t,Q.lines[1].at+.85,{size:[104,120]}):cap(['짜잔!'],t,a+.08,{y:400,size:[190],fill:['#c2571a']}))+`<rect width="1080" height="1920" fill="#fff" opacity="${1-ease((t-a)/.25)}"/>`}
function details(t){ // 카메라가 안경 → 머리 → 조끼로 다가감
 const V=[[297,262,2.6],[330,150,3.0],[300,452,3.2],[297,330,1.72]],q=cue[3],i=Math.max(0,since(t,q.map(v=>v-.12))),prev=i?V[i-1]:[297,330,1.7],k=ease((t-(q[i]-.12))/.34),[x0,y0,s]=prev.map((v,n)=>mix(v,V[i][n],k)),z=s*(1+.012*(t-q[i]));
 const p={...POSES.main[1],fx:'',mouth:lips(t)||'talk',curl:i===1?16*Math.exp(-(t-q[1])*2.4)*S(t-q[1],3.2):2*S(t,.7),lid:blink(t,q[0]+.45),L:[75,131+3*S(t,.7),38,50],tilt:1.2*S(t,.5)};
 if(i===3)Object.assign(p,{eyes:'happy',brow:'up',tilt:3*S(t,1.1),curl:7*S(t,1.1),dy:-26*Math.abs(Math.sin(cl((t-q[3]-.1)/.8)*Math.PI*2)),fx:'sparkle',fxs:1+.07*S(t,2)});
 const n=['동그란 안경','삐죽 솟은 머리','포근한 니트 조끼',''][i],g='g'+(++gid);
 return bg(['#ffe08a','#cfe6fb','#ffd9cf','#ffd9cf'][i])+rays(540,1000,'rgba(255,255,255,.35)',t)+`<g transform="translate(${540-x0*z} ${1010-y0*z}) scale(${z})">${draw(p).replace(/(id="|url\(#)([mc]\d+)/g,'$1'+g+'$2')}</g>`+(!n?'':cap([n],t,q[i]-.04,{y:i===2?1500:390,size:[124],fill:['#c2571a']}))}
function faces(t){
 const T=[['joy','기쁠 때','#ffe08a'],['sad','슬플 때','#d9d3f2'],['think','고민할 때','#cfe0fb'],['help','도움이 필요할 때','#cdeedd']],q=cue[4];
 return bg('#fff8e6')+cap(['언제나 함께해요!'],t,C[3]+.12,{y:400,size:[112],fill:['#c2571a']})+T.map(([n,l,c],i)=>{const k=(t-q[i]+.06)/.3;if(k<=0)return '';const cx=290+(i%2)*500,cy=755+(i>>1)*545,s=Math.max(.01,back(k)),d=t-q[i],now=since(t,q)===i||t>q[3]+.7,o={...POSES[n][1],tilt:(POSES[n][1].tilt||0)+2*S(t,1,i*.2),breath:2*S(t,1,i*.25),fxs:1+.08*S(t,2,i*.2),curl:6*S(t,1.2,i*.2)};
  if(n==='joy')o.dy=-22*Math.max(0,Math.sin(d*Math.PI*2.2))*(d<1.4||now?1:0);if(n==='think')o.look=[4,-5+2*S(t,.8)];if(n==='sad'){o.tilt=4+1.5*S(t,.5);o.curl=-10;o.dy=3+2*S(t,.5)}if(n==='help')o.L=[88+3*S(t,2),152+13*S(t,2),44,50];
  const g=t-q[4];let up=0;if(g>-.02){up=-34*Math.abs(Math.sin((g-.05*i)*Math.PI*1.9))*(g>.05*i?1:0);o.dy=0;Object.assign(o,{...POSES[i%3?'cheer':'joy'][1],L:POSES[i%3?'cheer':'joy'][1].L,handL:'fist',look:[0,0],eyes:'happy',brow:'up',tilt:2*S(t,1,i*.2),mouth:lips(t)||'open',fx:i%3?'heart':'sparkle',curl:6*S(t,1.2,i*.2)})}
  return `<g transform="translate(${cx} ${cy+up}) scale(${s}) rotate(${mix(i%2?8:-8,0,cl(k))})"><rect x="-235" y="-260" width="470" height="520" rx="56" fill="${c}" stroke="${INK}" stroke-width="8"/>${chr(o,0,166,.76)}<text y="234" font-size="${l.length>6?54:60}" text-anchor="middle" fill="${INK}">${l}</text></g>`}).join('')}
function works(t){ // 빵쌤이 하는 일 (그림은 scenes.cjs)
 const q=cue[5],i=Math.max(0,since(t,q.map(v=>v-.08))),d=t-q[i],enter=back((d+.08)/.32),L=[['수업 앱도','뚝딱!'],['프로젝트 수업도','척척!'],['수업 자료','나눔까지!'],['함께 배움을','만들어 가요!']][i];
 return bg(['#d5def6','#d3efe2','#ffd9cf','#ffe9a8'][i])+rays(540,1050,'rgba(255,255,255,.38)',t)+(i?floor(1420,'#fff8e6',INK):'')+`<g transform="translate(0 ${(1-enter)*260})">${[SC.app1,SC.project,SC.share,SC.all][i](t,(d-.08)/.34,lips(t))}</g>`+cap(L,t,q[i]-.04,{size:[92,112]})}
function end(t){
 const a=C[5],e=Q.lines[5].at+Q.lines[5].dur+.1,m=lips(t),h=((t-e)*1.8)%1,hop=t>e&&t<e+2/1.8,j=hop?Math.sin(h*Math.PI):0,u=back((t-e)/.35);
 const p=t<e?{L:[78+4*S(t,2),118+16*S(t,2)],handL:'palm',R:[78+4*S(t,2,.5),118+16*S(t,2,.5)],handR:'palm',mouth:m||'open',brow:'up',tilt:3*S(t,1),curl:6*S(t,1)}:{L:[mix(80,96,j),mix(128,140,j)],R:[mix(80,96,j),mix(128,140,j)],mouth:'open',eyes:'happy',brow:'up',fx:'sparkle',fxs:1+.07*S(t,2),tilt:2.5*S(t,.9),dy:-34*j,curl:mix(6,-12,j)};
 return bg('#cfe6fb')+rays(540,1050,'#dff0ff',t)+floor(1420,'#f3d9a6','#dcb978')+chr(p,540,1545,1.62)+confetti(t,e,60)+(t<e?cap(['앞으로','자주 만나요!'],t,a+.15,{size:[104,124]}):cap(['배움메이커','빵쌤'],t,e,{y:300,size:[84,180]}).replace('y="128"','y="172"'))+(t>e+.35?pill('@ppang_sem',540,612,(t-e-.35)/.3,'#ffd75e',.76):'')}
const wipe=t=>C.slice(2,6).map((c,i)=>{if(i&&c===C[i+1])return '';const k=(t-c+.2)/.4;if(k<=0||k>=1)return '';const x=mix(-1900,1500,k);return `<g transform="translate(${x} 0) skewX(-14)"><rect x="0" width="1700" height="1920" fill="${['#f4b041','#ef5350','#23906c','#4a78cc'][i]}"/><rect x="1700" width="90" height="1920" fill="#fffdf3"/><rect x="-90" width="90" height="1920" fill="#fffdf3"/></g>`}).join('');
function frame(t){gid=0;const s=[hook,reveal,details,faces,works,end][Math.max(0,Math.min(5,since(t,C.slice(0,6))))];
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Jua"><filter id="sil" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .13  0 0 0 0 .09  0 0 0 1 0"/></filter>${s(t)}${wipe(t)}</svg>`}
(async()=>{
 const b=await chromium.launch(),at=process.argv.indexOf('--sheet'),sheet=at>0,q=[...cue[3],...cue[4],...cue[5]];
 const list=sheet?[0,.9,C[1]-.1,C[1]+.12,C[1]+.5,C[1]+1.9,C[2]-.02,...q.map((v,i)=>v+(i<4?.45:i<cue[3].length+cue[4].length?.9:1.1)),C[5]+.7,END-1.6,END-.1]:[...Array(N).keys()].map(i=>i/FPS);
 const open=async s=>{const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:s});await p.setContent(`<style>@font-face{font-family:Jua;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block}</style><div id=a style="font-family:Jua">빵쌤</div>`);await p.evaluate(()=>document.fonts.ready);return p},put=(p,t)=>p.evaluate(h=>{document.getElementById('a').innerHTML=h},frame(t));
 if(process.argv.includes('--first')){ // 첫 장면 이미지: 릴스 비율(9:16)과 피드 비율(4:5)
  const p=await open(1);await put(p,0);await p.screenshot({path:path.join(__dirname,'first-frame.png')});
  await p.evaluate(h=>{document.getElementById('a').innerHTML=h},frame(0).replace('translate(540 330)','translate(540 385)'));await p.screenshot({path:path.join(__dirname,'first-frame-feed.png'),clip:{x:0,y:220,width:1080,height:1350}});return b.close()}
 await Promise.all([0,1,2,3].map(async w=>{const p=await open(sheet?.28:1);for(let i=w;i<list.length;i+=4){await put(p,list[i]);await p.screenshot({path:`${TMP}/${String(i).padStart(4,'0')}.jpg`,quality:95,type:'jpeg'})}}));
 if(sheet){x('ffmpeg',['-loglevel','error','-y','-i',`${TMP}/%04d.jpg`,'-vf','tile=8x3','-frames:v','1',process.argv[at+1]]);console.log(C,END,cue);return b.close()}
 const p=await open(1);await put(p,END-1.15);await p.screenshot({path:path.join(__dirname,'cover.png')});await b.close();
 x('ffmpeg',['-loglevel','error','-y','-framerate','30','-i',`${TMP}/%04d.jpg`,'-i',`${TMP}/s.wav`,'-c:v','libx264','-crf','18','-preset','medium','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','loudnorm=I=-15:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.join(__dirname,'reel.mp4')]);
 x('python3',[path.join(__dirname,'sound.py'),`${TMP}/v.wav`,`${TMP}/v.json`,'--no-music']);
 x('ffmpeg',['-loglevel','error','-y','-i',path.join(__dirname,'reel.mp4'),'-i',`${TMP}/v.wav`,'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.join(__dirname,'reel-no-music.mp4')]);
 fs.rmSync(TMP,{recursive:true})})();
