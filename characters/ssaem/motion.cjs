// 움직이는 빵쌤: node characters/ssaem/motion.cjs → motion/*.gif(투명) *.mov(투명, 편집용) preview.mp4
const {draw}=require('./draw.cjs'),{chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync:x}=require('child_process');
const FPS=30,SIZE=720,OUT=path.join(__dirname,'motion'),TMP=fs.mkdtempSync(path.join(os.tmpdir(),'ssaem-'));
const S=(t,n=1,ph=0)=>Math.sin((t*n+ph)*2*Math.PI),mix=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const back=k=>{k=Math.max(0,Math.min(1,k));const c=1.7;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
// 깜빡임: at초에 0.2초 동안 눈을 세로로 납작하게
const blink=(s,...at)=>Math.min(1,...at.map(a=>{const d=Math.abs(s-a-.1)/.1;return d<1?mix(.08,1,ease(d)):1}));

const beat=(s,seq,per=.13)=>seq[Math.floor(s/per)%seq.length];
// 손은 팔보다, 머리카락은 머리보다 조금 늦게 따라오게 함(ph를 늦춤)
const CLIPS={
 idle:['기본',4,(t,s)=>({L:[75+2*S(t,2),131+3*S(t,2,-.06),38,50],handL:'shaka',rotL:6*S(t,4,-.1),R:[62+2*S(t,2,.1),100+2*S(t,2),38,30],itemR:'pencil',tiltR:17+3*S(t,2,-.1),mouth:'talk',tilt:1.6*S(t),lid:blink(s,1.2,3.1),breath:1.8*S(t,2),curl:5*S(t,2,-.12)})],
 hello:['인사',3,(t,s)=>({L:[82+4*S(t,5,.06),115+16*S(t,5),38,46],rotL:12*S(t,5,-.12),handL:'palm',R:[27+2*S(t,2),6+2*S(t,2,-.1),38,34],mouth:'open',brow:'up',tilt:-3+3*S(t,2),lid:blink(s,1.4),breath:1.6*S(t,4),curl:7*S(t,4,-.15)})],
 teach:['설명',4,(t,s)=>({L:[78+5*S(t,2),102+11*S(t,2,-.06)],rotL:7*S(t,2,-.14),handL:'palm',R:[74+4*S(t,4),106+7*S(t,4,-.05)],itemR:'pencil',tiltR:30+7*S(t,4,-.1),mouth:s>3.4?'talk':beat(s,['talk','small','open','talk','small','o','talk','open','small']),look:[-2+3*S(t),0],tilt:-1+2.4*S(t,2),lid:blink(s,.9,3.5),breath:1.6*S(t,4),curl:5*S(t,4,-.12)})],
 idea:['아이디어',4,(t,s)=>{ // 고민 → 반짝! → 다시 고민으로 이어짐
  const k=back((s-1.7)/.35)*(1-ease((s-3.55)/.4)),on=s>1.8&&s<3.65,hop=s>1.75&&s<2.15?Math.sin((s-1.75)/.4*Math.PI):0,land=s>2.12&&s<2.3?Math.sin((s-2.12)/.18*Math.PI):0;
  const q=k<.4?k*.35:.64+(k-.4)*.6; // 소매가 접혔다 펴지는 각도는 눈 깜빡일 때 한 번에 건너뜀
  const pop=on?back((s-1.8)/.3)*(1-ease((s-3.45)/.2)):s<1.7?1-ease((s-1.5)/.2):ease((s-3.75)/.25);
  return {L:[49,mix(-58,-52,k),39,mix(24,27,k)],R:[mix(10,76,q),mix(-150,-214+(on?4*S(t,6):0),q),mix(44,38,q),mix(53,42,q)],rotR:30*q+(on?5*S(t,6,-.1):0),handR:'point',mouth:on?'open':'side',brow:on?'up':'quirk',look:on?[2,-3]:[4,-5+2*S(t,2)],tilt:mix(2,-2,k)+(on?1.6*S(t,3):1.4*S(t,2)),fx:on?'bulb':'question',lid:blink(s,.8,1.68,3.6),breath:1.5*S(t,3),dy:-24*hop,sq:1-.04*land,curl:-12*hop+10*land+4*S(t,2),fxs:Math.max(.001,pop)}}],
 joy:['신남',2,t=>{const h=(t*4)%1,j=Math.sin(h*Math.PI),land=Math.max(0,1-Math.min(h,1-h)/.14);return {L:[mix(74,96,j),mix(120,140,j)],R:[mix(74,96,j),mix(120,140,j)],mouth:'open',eyes:'happy',brow:'up',fx:'sparkle',tilt:-1+3*S(t,2),dy:-34*j,sq:1-.055*land,curl:mix(10,-12,j),fxs:1+.07*S(t,4)}}],
};
const box='viewBox="-30 -35 660 660"';
(async()=>{
 fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch(),only=process.argv.slice(2);
 await Promise.all(Object.entries(CLIPS).filter(([n])=>!only.length||only.includes(n)).map(async([n,[,sec,f]])=>{
  const p=await b.newPage({viewport:{width:SIZE,height:SIZE}}),N=sec*FPS;fs.mkdirSync(`${TMP}/${n}`);
  await p.setContent(`<style>body{margin:0}svg{display:block}</style><svg id=a width=${SIZE} height=${SIZE} ${box}></svg>`);
  for(let i=0;i<N;i++){await p.evaluate(h=>{document.getElementById('a').innerHTML=h},draw(f(i/N,i/FPS)));await p.screenshot({path:`${TMP}/${n}/${String(i).padStart(4,'0')}.png`,omitBackground:true})}
  const src=['-loglevel','error','-y','-framerate',FPS,'-i',`${TMP}/${n}/%04d.png`].map(String);
  x('ffmpeg',[...src,'-c:v','prores_ks','-profile:v','4444','-pix_fmt','yuva444p10le','-qscale:v','14',`${OUT}/${n}.mov`]);
  x('ffmpeg',[...src,'-vf','fps=20,scale=400:-1:flags=lanczos,split[a][b];[a]palettegen=reserve_transparent=1[p];[b][p]paletteuse=alpha_threshold=128:dither=none',`${OUT}/${n}.gif`]);
  x('ffmpeg',['-loglevel','error','-y','-f','lavfi','-i',`color=0xdceefe:s=${SIZE}x${SIZE}:r=${FPS}`,...src.slice(3),'-filter_complex','[0][1]overlay=shortest=1','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',`${TMP}/${n}.mp4`]);
 }));await b.close();
 if(!only.length){fs.writeFileSync(`${TMP}/l.txt`,['hello','idle','teach','idea','joy'].map(n=>`file ${n}.mp4`).join('\n'));x('ffmpeg',['-loglevel','error','-y','-f','concat','-i',`${TMP}/l.txt`,'-c','copy','-movflags','+faststart',`${OUT}/preview.mp4`])}
 console.log(TMP)})();
