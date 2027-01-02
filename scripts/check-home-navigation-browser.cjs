// Run from the repository root against a local production build at 127.0.0.1:3193.
// Optional browser tools: npm install --prefix .local/browser playwright-core axe-core @sparticuz/chromium.
const assert=require('node:assert/strict');const {chromium}=require('../.local/browser/node_modules/playwright-core');
(async()=>{const {default:b}=await import('../.local/browser/node_modules/@sparticuz/chromium/build/index.js');const browser=await chromium.launch({executablePath:await b.executablePath(),args:b.args.filter(a=>a!=='--disable-web-security')});try{
 const origin='http://127.0.0.1:3193';
 for(const width of [320,390,768,1024,1440]){
  const p=await browser.newPage({viewport:{width,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(origin);
  const section=p.getByRole('region',{name:'Sample journey ideas'}); const filters=section.getByRole('group',{name:'Filter sample journey concepts'});
  await filters.getByRole('button',{name:'Culture'}).click();assert.equal(await section.getByRole('heading',{name:'Heritage & handmade'}).count(),1);assert.equal(await section.getByRole('heading',{name:'Annapurna trail days'}).count(),0);
  await filters.getByRole('button',{name:'Trekking',exact:true}).click();assert.equal(await section.getByRole('heading',{name:'Annapurna trail days'}).count(),1);
  await filters.getByRole('button',{name:'Nature',exact:true}).click();assert.equal(await section.getByRole('heading',{name:'A nature pause in Chitwan'}).count(),1);
  await filters.getByRole('button',{name:'All experiences',exact:true}).click();assert.equal(await section.locator('article').count(),3);
  if(width<1024){await p.evaluate(()=>scrollTo(0,0));const menu=p.locator('header summary');await menu.click();const nav=p.getByRole('navigation',{name:'Mobile navigation'});assert.ok(await nav.isVisible());await p.keyboard.press('Escape');assert.equal(await menu.evaluate(e=>e.parentElement.open),false);assert.equal(await menu.evaluate(e=>document.activeElement===e),true);await menu.click();await nav.getByRole('link',{name:'Day trips'}).click();await p.waitForURL('**/day-trips');assert.equal(await p.locator('header details').evaluate(e=>e.open),false);await p.goto(origin);}
  else{await p.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Day trips'}).click();await p.waitForURL('**/day-trips');await p.goto(origin);}
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if([390,1440].includes(width)){await p.addScriptTag({path:require.resolve('../.local/browser/node_modules/axe-core/axe.min.js')});const issues=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(issues,[]);await p.screenshot({path:'.local/home-'+width+'.png'});}
  assert.deepEqual(errors,[]);await p.close();console.log(width+'px filters, navigation and overflow passed');
 }
 const p=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await p.goto(origin);const section=p.getByRole('region',{name:'Sample journey ideas'});assert.equal(await section.getByRole('button',{name:'Culture'}).isDisabled(),true);await section.getByRole('link',{name:'View all experiences.',exact:true}).click();await p.waitForURL('**/experiences');await p.locator('header summary').click();await p.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Day trips'}).click();await p.waitForURL('**/day-trips');console.log('No-JS navigation and fallback passed');await p.close();
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
