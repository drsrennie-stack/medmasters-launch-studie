const {chromium}=require('playwright');
(async()=>{
 const [,,name,only]=process.argv;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto(`file:///tmp/reels2/${name}.html`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 const fps=24,D=await p.evaluate(()=>window.D);
 const dir=`/tmp/reels2/f-${name}`;require('fs').mkdirSync(dir,{recursive:true});
 const times=only?only.split(',').map(Number):[...Array(Math.round(fps*D)).keys()].map(i=>i/fps);
 let i=0;for(const t of times){await p.evaluate(t=>setT(t),t);
  await p.screenshot({path:`${dir}/${only?'s_'+t:String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:90});i++;}
 await b.close();})();
