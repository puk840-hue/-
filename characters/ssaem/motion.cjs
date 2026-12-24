// 움직이는 빵쌤: node characters/ssaem/motion.cjs → motion/*.gif(투명) *.mov(투명, 편집용) preview.mp4
const {draw}=require('./draw.cjs'),{chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync:x}=require('child_process');
const FPS=30,SIZE=720,OUT=path.join(__dirname,'motion'),TMP=fs.mkdtempSync(path.join(os.tmpdir(),'ssaem-'));
const S=(t,n=1,ph=0)=>Math.sin((t*n+ph)*2*Math.PI),mix=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const back=k=>{k=Math.max(0,Math.min(1,k));const c=1.7;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
// 깜빡임: at초에 0.2초 동안 눈을 세로로 납작하게
const blink=(s,...at)=>Math.min(1,...at.map(a=>{const d=Math.abs(s-a-.1)/.1;return d<1?mix(.08,1,ease(d)):1}));

// p: draw 옵션, m: {lid, dy 몸 전체 높이, breath 숨쉬기, curl 삐친 머리 각도, sq 납작함, fx 크기}
function frame(p,m={}){
 let {lid=1}=m;if(lid<.35){p={...p,eyes:'closed'};lid=1}      // 거의 감기면 감은 눈 선으로
 let s=draw(p);const {dy=0,breath=0,curl=0,sq=1,fx=1}=m;
 s=s.replace('<g id="eyes">',`<g id="eyes" transform="translate(0 ${262*(1-lid)}) scale(1 ${lid})">`);
 s=s.replace('<path d="M306 92Q304 72 322 64"',`<path transform="rotate(${curl} 306 96)" d="M306 92Q304 72 322 64"`);
 const i=s.indexOf('/>')+2,sh=1+dy/260;                       // 맨 앞은 그림자
 const shadow=`<g transform="translate(${300*(1-sh)} ${556*(1-sh)}) scale(${sh})">${s.slice(0,i)}</g>`;
 let rest=s.slice(i),b=rest.indexOf('<g id="body">');
 let up=rest.slice(b),fxs='';
 if(p.fx){const e=up.lastIndexOf('</g>',up.indexOf('id="armR"')<0?undefined:up.length);const plain=draw({...p,fx:null});const u0=plain.slice(plain.indexOf('<g id="body">')).length;const raw=s.slice(s.length-(draw(p).length-plain.length));fxs=raw;up=up.slice(0,up.length-raw.length)}
 const [fx0,fy0]=p.fx==='bulb'?[524,98]:p.fx==='question'?[506,112]:[300,150];
 return `${shadow}<g transform="translate(${300*(1-(2-sq))} ${556*(1-sq)+dy}) scale(${2-sq} ${sq})">${rest.slice(0,b)}<g transform="translate(0 ${breath})">${up}</g></g>${fxs?`<g transform="translate(${fx0*(1-fx)} ${fy0*(1-fx)}) scale(${fx})">${fxs}</g>`:''}`;
}
const CLIPS={
 idle:['기본',4,(t,s)=>frame({L:[72+2*S(t,2),140+3*S(t,2)],handL:'shaka',rotL:9*S(t,4),R:[62+2*S(t,2,.1),118],itemR:'pencil',tiltR:14+3*S(t,2),brow:'calm',tilt:1.5*S(t)},{lid:blink(s,1.2,3.1),breath:2.2*S(t,2),curl:5*S(t,2,.15)})],
 hello:['인사',3,(t,s)=>frame({L:[96+4*S(t,5,.1),124+14*S(t,5)],rotL:22+10*S(t,5,-.08),handL:'palm',R:[28+2*S(t,2),10],mouth:'open',brow:'up',tilt:-3+3*S(t,2)},{lid:blink(s,1.4),breath:2*S(t,4),curl:9*S(t,5,-.15)})],
 joy:['신남',2,(t)=>{const h=(t*4)%1,j=Math.sin(h*Math.PI),land=Math.max(0,1-Math.min(h,1-h)/.14);return frame({L:[mix(84,112,j),126+8*j,40],R:[mix(84,112,j),126+8*j,40],mouth:'open',eyes:'happy',brow:'up',fx:'sparkle',tilt:3*S(t,2)},{dy:-34*j,sq:1-.055*land,curl:mix(-10,12,j),fx:1+.12*S(t,4)})}],
 teach:['설명',4,(t,s)=>{const k=Math.floor(s*8),mouth=s>3.35?'smile':['talk','smile','open','talk','o','talk','open','smile'][k%8];return frame({L:[62+5*S(t,2),96+12*S(t,2,.1)],handL:'palm',R:[86+4*S(t,4),128+7*S(t,4,.1)],itemR:'pencil',tiltR:46+7*S(t,4,.15),mouth,look:[-3+3*S(t),0],tilt:2.5*S(t,2)},{lid:blink(s,.9,3.4),breath:1.8*S(t,4),curl:5*S(t,4)})}],
 idea:['아이디어',4,(t,s)=>{ // 고민 2초 → 반짝! → 다시 고민으로 이어짐
  const k=back((s-1.7)/.35)*(1-ease((s-3.6)/.35)),on=s>1.8&&s<3.7,hop=s>1.75&&s<2.15?Math.sin((s-1.75)/.4*Math.PI):0;
  const pop=on?back((s-1.8)/.3)*(1-ease((s-3.5)/.2)):s<1.7?1-ease((s-1.5)/.2):ease((s-3.75)/.25);
  return frame({L:[mix(34,40,k),mix(-72,-52,k),mix(48,40,k)],R:[mix(30,96,k),mix(-146,-222+(on?5*S(t,6):0),k),mix(46,40,k)],rotR:40*k,handR:'point',mouth:on?'open':'side',brow:on?'up':'quirk',look:on?[4,-4]:[6,-7+2*S(t,2)],tilt:mix(4,0,k)+(on?-2*S(t,3):1.5*S(t,2)),fx:on?'bulb':'question'},{lid:blink(s,.8,1.68),dy:-26*hop,breath:1.8*S(t,3),curl:14*hop+4*S(t,2),fx:Math.max(.001,pop)})}],
};
const box='viewBox="-30 -40 660 660"';
(async()=>{
 fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch(),only=process.argv.slice(2);
 await Promise.all(Object.entries(CLIPS).filter(([n])=>!only.length||only.includes(n)).map(async([n,[,sec,f]])=>{
  const p=await b.newPage({viewport:{width:SIZE,height:SIZE}}),N=sec*FPS;fs.mkdirSync(`${TMP}/${n}`);
  await p.setContent(`<style>body{margin:0}svg{display:block}</style><svg id=a width=${SIZE} height=${SIZE} ${box}></svg>`);
  for(let i=0;i<N;i++){await p.evaluate(h=>{document.getElementById('a').innerHTML=h},f(i/N,i/FPS));await p.screenshot({path:`${TMP}/${n}/${String(i).padStart(4,'0')}.png`,omitBackground:true})}
  const src=['-loglevel','error','-y','-framerate',FPS,'-i',`${TMP}/${n}/%04d.png`].map(String);
  x('ffmpeg',[...src,'-c:v','prores_ks','-profile:v','4444','-pix_fmt','yuva444p10le','-qscale:v','14',`${OUT}/${n}.mov`]);
  x('ffmpeg',[...src,'-vf','fps=20,scale=400:-1:flags=lanczos,split[a][b];[a]palettegen=reserve_transparent=1[p];[b][p]paletteuse=alpha_threshold=128:dither=none',`${OUT}/${n}.gif`]);
  x('ffmpeg',['-loglevel','error','-y','-f','lavfi','-i',`color=0xdde6f6:s=${SIZE}x${SIZE}:r=${FPS}`,...src.slice(3),'-filter_complex','[0][1]overlay=shortest=1','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',`${TMP}/${n}.mp4`]);
 }));await b.close();
 if(!only.length){fs.writeFileSync(`${TMP}/l.txt`,['hello','idle','teach','idea','joy'].map(n=>`file ${n}.mp4`).join('\n'));x('ffmpeg',['-loglevel','error','-y','-f','concat','-i',`${TMP}/l.txt`,'-c','copy','-movflags','+faststart',`${OUT}/preview.mp4`])}
 console.log(TMP)})();
