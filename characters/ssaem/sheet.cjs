// 캐릭터 시트와 동작별 SVG 만들기: node characters/ssaem/sheet.cjs
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const {draw,POSES}=require('./draw.cjs');
const svg=p=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">${draw(p).replace(/hf(\d)/g,'hf$1')}</svg>`;
const font=fs.readFileSync(path.join(__dirname,'font/jua-korean-400-normal.woff2'),'base64');
const cell=k=>`<figure>${svg(POSES[k][1])}<figcaption>${POSES[k][0]}</figcaption></figure>`;
(async()=>{fs.mkdirSync(path.join(__dirname,'poses'),{recursive:true});
 for(const k in POSES)fs.writeFileSync(path.join(__dirname,'poses',k+'.svg'),svg(POSES[k][1]));
 const html=`<!doctype html><meta charset=utf8><style>@font-face{font-family:Jua;src:url(data:font/woff2;base64,${font})}body{margin:0;width:1500px;font-family:Jua;color:#40302b;background:#dde6f7}svg{display:block;width:100%}figure{margin:0;text-align:center}figcaption{font-size:30px;margin:-4px 0 22px}.top{display:grid;grid-template-columns:660px 1fr;align-items:center;padding:20px 30px 0}.g{display:grid;grid-template-columns:repeat(2,1fr)}.main svg{width:660px}.main figcaption{font-size:44px}.row{display:grid;grid-template-columns:repeat(4,1fr);padding:0 30px 10px}.wear{background:#f4dfae;display:grid;grid-template-columns:repeat(3,1fr);padding:16px 90px 6px;gap:20px}</style>
 <div class=top><div class=main><figure>${svg(POSES.main[1])}<figcaption>빵쌤</figcaption></figure></div><div class=g>${['hello','joy','wow','think'].map(cell).join('')}</div></div><div class=row>${['idea','teach','tired','cheer'].map(cell).join('')}</div><div class=wear>${['apron','sport','talk'].map(cell).join('')}</div>`;
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:1500,height:900},deviceScaleFactor:2});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'sheet.png'),fullPage:true});await b.close()})();
