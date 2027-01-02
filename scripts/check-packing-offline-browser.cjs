// Run against local hosted-mode production build at 127.0.0.1:3193.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium}=require('../.local/browser/node_modules/playwright-core');
(async()=>{
 const {default:b}=await import('../.local/browser/node_modules/@sparticuz/chromium/build/index.js');
 const browser=await chromium.launch({executablePath:await b.executablePath(),args:b.args.filter(a=>a!=='--disable-web-security')});
 try{
 const path='http://127.0.0.1:3193/guides/trekking-packing-checklist';
 for(const width of [320,390,768,1024,1440]){
   const p=await browser.newPage({viewport:{width,height:844},acceptDownloads:true});
   const errors=[],writes=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))writes.push(r.method())});
   await p.goto(path);
   const cb=p.getByRole('checkbox');assert.equal(await cb.count(),19);
   await cb.first().check();await cb.nth(5).check();
   assert.equal(await p.getByRole('status').textContent(),'2 of 19 items checked');
   const groups=p.getByRole('region',{name:'Pack the essentials.'}).getByRole('group');assert.match(await groups.nth(0).innerText(),/1 of 5 checked/);assert.match(await groups.nth(1).innerText(),/1 of 5 checked/);
   const [download]=await Promise.all([p.waitForEvent('download'),p.getByRole('button',{name:'Download checklist (.txt)'}).click()]);
   assert.equal(download.suggestedFilename(),'aweescapes-nepal-packing-checklist.txt');
   const txt=await fs.readFile(await download.path(),'utf8');
   assert.equal((txt.match(/^\[x\]/gm)||[]).length,2);assert.equal((txt.match(/^\[ \]/gm)||[]).length,17);
   assert.match(txt,/\[x\] Broken-in trekking footwear/);assert.match(txt,/\[x\] Water bottle and suitable treatment method/);assert.match(txt,/General preparation only/);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.deepEqual(writes,[]);assert.equal(await p.evaluate(()=>localStorage.length),0);
   if([390,1440].includes(width)){
     await p.addScriptTag({path:require.resolve('../.local/browser/node_modules/axe-core/axe.min.js')});
     const issues=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(issues,[]);
     await p.locator('#checklist-title').scrollIntoViewIfNeeded();
     await p.screenshot({path:'.local/packing-'+width+'.png'});
   }
   if(width===390){await p.pdf({path:'.local/packing-print.pdf',format:'A4',printBackground:true});}
   await p.getByRole('button',{name:'Reset checklist'}).click();assert.equal(await p.getByRole('status').textContent(),'0 of 19 items checked');
   await p.reload();assert.equal(await cb.first().isChecked(),false);
   assert.deepEqual(errors,[]);await p.close();console.log(width+'px ticks, groups, downloaded text, reset, privacy and fit passed');
 }
 const p=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
 await p.goto(path);assert.equal(await p.getByRole('button',{name:'Download checklist (.txt)'}).isDisabled(),true);
 assert.equal(await p.getByRole('checkbox').first().isDisabled(),true);assert.ok(await p.getByText('Interactive checks and downloads need JavaScript.',{exact:false}).isVisible());
 assert.equal(await p.getByRole('checkbox').count(),19);await p.pdf({path:'.local/packing-no-js-print.pdf',format:'A4'});await p.close();
 console.log('No-JS full printable source and disabled interactive controls passed');
 } finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
