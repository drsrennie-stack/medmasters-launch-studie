const {chromium}=require('playwright');(async()=>{const [,,qs,out,dur]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///tmp/bow/wheel.html?film&'+qs);await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const fs=require('fs');fs.rmSync('/tmp/bow/sf',{recursive:true,force:true});fs.mkdirSync('/tmp/bow/sf');const N=Math.round((+dur||9.5)*30);
for(let i=0;i<N;i++){await p.evaluate(t=>setT(t),i/30);await p.screenshot({path:`/tmp/bow/sf/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:90,clip:{x:0,y:0,width:1080,height:1920}});}
await b.close();require('child_process').execSync(`ffmpeg -y -loglevel error -framerate 30 -i /tmp/bow/sf/f%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 ${out}`)})();
