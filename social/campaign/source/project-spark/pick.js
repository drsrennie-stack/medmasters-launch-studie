const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const idea=process.argv[2]||'';await p.goto('file:///tmp/bow/pick.html'+(idea?'?idea='+encodeURIComponent(idea):''));await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:process.argv[3]||'/tmp/bow/pick.png'});await b.close()})();
