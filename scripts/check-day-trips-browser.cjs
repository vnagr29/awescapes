// Local production preview, with optional browser packages under .local/browser.
// No real contact details or external form submissions.
const assert=require('node:assert/strict');
const {chromium}=require('../.local/browser/node_modules/playwright');
(async()=>{
 const {default:binary}=await import('../.local/browser/node_modules/@sparticuz/chromium/build/index.js');
 const browser=await chromium.launch({executablePath:await binary.executablePath(),args:binary.args.filter(a=>a!=='--disable-web-security')});
 const base=process.env.TEST_ORIGIN||'http://localhost:3193';
 try{
 for(const width of [320,390,768,1024,1440]){
  const p=await browser.newPage({viewport:{width,height:850}});
  await p.goto(base+'/');
  assert.equal(await p.locator('article[data-day-trip]').count(),2);
  await p.getByRole('link',{name:'All six day trips'}).focus();await p.keyboard.press('Enter');await p.waitForURL('**/day-trips');
  assert.equal(await p.locator('[data-day-trip]').count(),6);
  const choices=p.getByRole('region',{name:'How much time do you have?'});
  assert.equal(await choices.locator('[data-time-choice]').count(),3);
  assert.equal(await choices.getByRole('link').count(),6);
  for(const link of await choices.getByRole('link').all())assert.ok((await link.boundingBox()).height>=44);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if([390,1440].includes(width)){
   await p.addScriptTag({path:require.resolve('../.local/browser/node_modules/axe-core/axe.min.js')});
   assert.deepEqual(await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id)),[]);
   await p.screenshot({path:'.local/day-trip-choices-'+width+'.png',fullPage:true});
  }
  await choices.getByRole('link',{name:/Sarangkot/}).focus();await p.keyboard.press('Enter');await p.waitForURL('**/day-trips/sarangkot');
  await p.goto(base+'/day-trips');
  assert.equal(await p.locator('#kathmandu [data-day-trip]').count(),3);
  assert.equal(await p.locator('#pokhara [data-day-trip]').count(),3);
  assert.equal(await p.getByText('Nature guide required for international visitors',{exact:true}).count(),2);
  await p.getByRole('link',{name:'From Pokhara ↓'}).click();await p.waitForURL('**#pokhara');
  await p.getByRole('link',{name:'From Kathmandu ↓'}).click();await p.waitForURL('**#kathmandu');
  const button=p.getByRole('link',{name:'Explore day trip: Nagarjun & Jamacho'});
  assert.ok((await button.boundingBox()).height>=44);
  await button.focus();await p.keyboard.press('Enter');await p.waitForURL('**/day-trips/jamacho');
  assert.match(await p.locator('#access').innerText(),/protected national park with controlled visitor access/);
  assert.match(await p.locator('#access').innerText(),/NPR 100[\s\S]*NPR 600[\s\S]*NPR 1,000/);
  assert.match(await p.getByText('A nature guide is mandatory for SAARC and other international visitors.').innerText(),/mandatory/);
  const accessLink=p.getByRole('link',{name:'See entry fees and official contact'});
  assert.ok((await accessLink.boundingBox()).height>=44);
  await accessLink.focus();await p.keyboard.press('Enter');await p.waitForURL('**#access');
  assert.equal(await p.locator('#access a[href="tel:+97714370355"]').count(),1);
  assert.equal(await p.locator('#access a[href="tel:+97714370430"]').count(),1);
  assert.equal(await p.getByRole('link',{name:'Official rates and guide rule'}).getAttribute('href'),'https://snnp.gov.np/pages/fees/');
  const toolbar=p.getByRole('navigation',{name:'Quick day trip actions'});
  if(width<768){assert.ok(await toolbar.isVisible());const box=await toolbar.boundingBox();assert.ok(box.y+box.height<=851);for(const link of await toolbar.getByRole('link').all())assert.ok((await link.boundingBox()).height>=44);}
  else assert.equal(await toolbar.isVisible(),false);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if([390,1440].includes(width)){
   await p.addScriptTag({path:require.resolve('../.local/browser/node_modules/axe-core/axe.min.js')});
   const issues=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(issues,[]);
   await p.screenshot({path:'.local/jamacho-'+width+'.png'});
  }
  const plan=width<768?toolbar.getByRole('link',{name:'Plan this outing'}):p.getByRole('link',{name:'Plan this outing →'}).first();
  await plan.click();await p.waitForURL('**/plan-your-trip?experience=*');
  assert.equal(await p.getByLabel('Experience or destination').inputValue(),'Nagarjun Forest & Jamacho hike');
  assert.equal(await p.getByRole('region',{name:'Day trip planning context'}).count(),1);
  assert.match(await p.getByRole('region',{name:'Day trip planning context'}).innerText(),/requires a nature guide for SAARC and other international visitors/);
  await p.goto(base+'/day-trips/sundarijal');
  assert.match(await p.locator('#access').innerText(),/NPR 100[\s\S]*NPR 600[\s\S]*NPR 1,000/);
  assert.equal(await p.getByText('A nature guide is mandatory for SAARC and other international visitors.').count(),1);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  console.log(width+'px: home → collection → region → Jamacho → prefilled plan, action sizes, overflow passed');
  await p.close();
 }
 const p=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const slugs=['jamacho','sundarijal','nagarkot','sarangkot','peace-pagoda','australian-camp'];
 for(const slug of slugs){
  await p.goto(base+'/day-trips/'+slug);
  assert.equal(await p.locator('#day-outline li').count(),3);
  const park=['jamacho','sundarijal'].includes(slug);
  assert.equal(await p.getByText('A nature guide is mandatory for SAARC and other international visitors.').count(),park?1:0);
  if(park){assert.match(await p.locator('#access').innerText(),/NPR 600/);assert.equal(await p.locator('#access a[href="tel:+97714370355"]').count(),1);}
  await p.locator('a[href="/photo-credits#day-trips-'+slug+'"]').first().click();
  assert.equal(await p.locator('#day-trips-'+slug).count(),1);
 }
 await p.goto(base+'/day-trips');await p.getByRole('region',{name:'How much time do you have?'}).getByRole('link',{name:/Nagarjun/}).click();await p.waitForURL('**/day-trips/jamacho');
 await p.goto(base+'/day-trips');await p.getByRole('link',{name:'From Pokhara ↓'}).click();await p.waitForURL('**#pokhara');
 console.log('All six day outlines, park rules and exact photo credits work without JS; city links work.');
 const landscape=await browser.newPage({viewport:{width:667,height:375}});
 await landscape.goto(base+'/day-trips/jamacho');assert.equal(await landscape.getByRole('navigation',{name:'Quick day trip actions'}).isVisible(),false);
 assert.ok(await landscape.getByRole('link',{name:'Plan this outing →'}).first().isVisible());await landscape.close();
 console.log('Short landscape leaves the inline planning action available.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
