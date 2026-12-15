const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
const cine=fs.readFileSync('/home/user/drsrennie-stack/battleship-neuro/cinematic.js','utf8').replace('const r=(now-started)/1000;','const r=(now-started)/1000*(window.__ts||1); window.__r=r;');
await p.route(/cinematic\.js/,r=>r.fulfill({body:cine,contentType:'text/javascript'}));
await p.route(/three\.min\.js/,r=>r.fulfill({path:'/tmp/vs/node_modules/three/build/three.min.js',contentType:'text/javascript'}));
await p.route(/supabase|jsdelivr/,r=>r.abort());
let html=fs.readFileSync('/home/user/drsrennie-stack/battleship-neuro/index.html','utf8').replace('let S=null, POOL=[];','let S=null, POOL=[]; window.__vs={get S(){return S},QS:()=>QS(),fireAt:i=>fireAt(i),answer:()=>{}};');
await p.route(/localhost:8777\/index\.html/,r=>r.fulfill({body:html,contentType:'text/html'}));
p.on('pageerror',e=>console.log('PERR',e.message));
await p.goto('http://localhost:8777/index.html');await p.waitForTimeout(1000);
await p.click('#introSkip');await p.waitForTimeout(1200);
await p.screenshot({path:'/tmp/vs/frames/start.png'});
await p.evaluate(()=>{const c=document.getElementById('sb_physiology');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}));});
await p.selectOption('#levelSel','advanced');await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.getElementById('tg_4');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}));});
await p.keyboard.press('Escape');
await p.click('#startForm button[type=submit]');await p.waitForTimeout(2000);
await p.screenshot({path:'/tmp/vs/frames/q.png'});
const correct=await p.evaluate(()=>__vs.QS()[__vs.S.last].a[0][0]);
const btn=p.getByRole('button',{name:correct});await btn.hover();await p.waitForTimeout(300);await p.screenshot({path:'/tmp/vs/frames/q_hover.png'});
await btn.click();await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/vs/frames/q_right.png'});
// patrol boat cells
const cells=await p.evaluate(()=>{const S=__vs.S;const i=S.enemy.ships.findIndex(s=>s.len===2);return S.enemy.map.map((v,k)=>v===i?k:-1).filter(k=>k>=0);});
console.log('cells',cells);
await p.evaluate(()=>{window.__ts=0.012});
for(const [n,k] of [['hit',cells[0]],['sink',cells[1]]]){
  await p.evaluate(k=>{window.__r=-1;__vs.fireAt(k)},k);
  let f=0,seen=false;const log=[];
  for(let t=0;t<100000;t++){
    const r=await p.evaluate(()=>{const w=document.querySelector('[data-vc="wrap"]');const open=!!(w&&w.getBoundingClientRect().width>0&&getComputedStyle(w).visibility!=='hidden'&&w.offsetParent!==null);return open?window.__r:-2});
    if(r===-2){ if(seen)break; await p.waitForTimeout(50); continue;}
    if(r<0){await p.waitForTimeout(20);continue;}
    seen=true; const fn=`${n}_${String(f).padStart(4,'0')}.jpg`;
    await p.locator('[data-vc="frame"]').screenshot({path:'/tmp/vs/frames/'+fn,type:'jpeg',quality:90});
    const r2=await p.evaluate(()=>window.__r); log.push([fn,(r+r2)/2]); f++;
  }
  fs.writeFileSync(`/tmp/vs/frames/${n}.json`,JSON.stringify(log)); console.log(n,f,log.length?log[log.length-1][1]:0);
  await p.waitForTimeout(2500); await p.screenshot({path:`/tmp/vs/frames/${n}_after.png`});
}
await b.close();})();
