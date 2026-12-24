// 인스타그램 프로필 사진 (1080x1080, 동그랗게 잘려도 안전). 실행: NODE_PATH=$(npm root -g) node profile.cjs
const {draw,POSES}=require('./draw.cjs'),fs=require('fs'),{chromium}=require('playwright');
const font=fs.readFileSync(__dirname+'/font/jua-korean-400-normal.woff2').toString('base64');
const still={fx:'',look:[0,0]};
const V=[
 ['1-sky','#a9d4f8','#c3e2fb',{...POSES.hello[1],...still},[297,288,2.2]],
 ['2-yellow','#ffd45c','#ffe08a',{...POSES.joy[1],...still,L:[24,2,38,34],R:[24,2,38,34]},[297,262,2.55]],
 ['3-green','#2f7d5f','#3c8f6f',{...POSES.main[1],...still,mouth:'open',handL:'shaka'},[297,292,2.12]],
 ['4-coral','#ff9d86','#ffb3a0',{...POSES.hello[1],...still,L:[24,2,38,34],handL:'fist',mouth:'smile'},[297,262,2.55]]];
// 아래쪽 테두리를 따라 휘어진 계정 이름 띠
const BAND=['#304c98','#4a2a1c','#ffd45c','#4a2a1c'],INKS=['#fffdf3','#fffdf3','#4a2a1c','#fffdf3'];
const arc=(r,d)=>{const q=d*Math.PI/180;return `M${540-r*Math.sin(q)} ${540+r*Math.cos(q)}A${r} ${r} 0 0 0 ${540+r*Math.sin(q)} ${540+r*Math.cos(q)}`};
const name=i=>`<path d="${arc(478,47)}" fill="none" stroke="#fffdf3" stroke-width="126" stroke-linecap="round"/><path d="${arc(478,47)}" fill="none" stroke="${BAND[i]}" stroke-width="106" stroke-linecap="round"/><path id="a${i}" d="${arc(503,70)}" fill="none"/><text font-family="Jua" font-size="98" letter-spacing="5" fill="${INKS[i]}" text-anchor="middle"><textPath href="#a${i}" startOffset="50%">@ppang_sem</textPath></text>`;
const svg=([n,a,b,p,[x,y,s]],i,tag)=>`<svg width="100%" viewBox="0 0 1080 1080" style="display:block"><rect width="1080" height="1080" fill="${a}"/><g transform="translate(540 560)">${Array.from({length:12},(_,k)=>`<path d="M0 0L-120 -900H120Z" transform="rotate(${k*30+15})" fill="${b}"/>`).join('')}</g><g transform="translate(${540-x*s} ${540-y*s}) scale(${s})"><g filter="url(#o${i})">${draw(p).replace(/<ellipse[^>]*cy="519"[^>]*>/,'').replace(/(id="|url\(#)([mc]\d+)/g,'$1p'+i+'$2')}</g></g><filter id="o${i}" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="7"/><feComponentTransfer result="d"><feFuncA type="linear" slope="9"/></feComponentTransfer><feFlood flood-color="#fffdf3"/><feComposite in2="d" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>${tag?name(i):''}</svg>`;
(async()=>{const b=await chromium.launch(),css=`<style>@font-face{font-family:Jua;src:url(data:font/woff2;base64,${font})}body{margin:0;background:#fff;font:34px Jua;color:#4a2a1c}.c{border-radius:50%;overflow:hidden;margin:auto}</style>`;
const T=V.map(([n,a,c,p,[x,y,s]],i)=>[n,a,c,p,[297,i===2?299:300,i===2?2.02:2.12]]); // 글자 자리를 남긴 구도
for(const [L,tag,sfx] of [[V,false,''],[T,true,'-name']]){const p=await b.newPage({viewport:{width:1080,height:1080}});
 for(let i=0;i<L.length;i++){await p.setContent(css+svg(L[i],i,tag));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${__dirname}/profile/${L[i][0]}${sfx}.png`})}
 await p.setViewportSize({width:1600,height:640});
 await p.setContent(css+`<div style="display:flex;justify-content:space-around;align-items:center;height:640px;text-align:center">`+L.map((v,i)=>`<div><div class=c style="width:350px">${svg(v,i,tag)}</div><p style="margin:18px 0">${i+1}번</p><div style="display:flex;align-items:center;justify-content:center;gap:24px"><div class=c style="width:86px;margin:0">${svg(v,i,tag)}</div><div class=c style="width:40px;margin:0">${svg(v,i,tag)}</div></div></div>`).join(''));
 await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${__dirname}/profile/preview${sfx}.png`})}
await b.close()})();
