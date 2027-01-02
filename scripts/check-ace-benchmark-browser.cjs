// Optional: npm install --prefix .local/browser playwright axe-core @sparticuz/chromium.
// Run against production build at localhost:3193.
const assert=require('node:assert/strict');
const {chromium}=require('../.local/browser/node_modules/playwright');
(async()=>{
 const {default:binary}=await import('../.local/browser/node_modules/@sparticuz/chromium/build/index.js');
 const browser=await chromium.launch({executablePath:await binary.executablePath(),args:binary.args.filter(a=>a!=='--disable-web-security')});
 try {
  const origin='http://localhost:3193';
  for(const width of [320,390,768,1024,1440]){
   const p=await browser.newPage({viewport:{width,height:850}});
   await p.goto(origin+'/');
   const photo=p.getByRole('link',{name:'Photo credit: Trekkers in the Everest region · October 2014'});
   assert.equal(await photo.count(),1);
   assert.equal(await p.getByText('resized and display-cropped',{exact:false}).count(),0);
   await photo.focus(); await p.keyboard.press('Enter');
   await p.waitForURL('**/photo-credits#editorial-everest-trekkers-hero');
   const record=p.locator('#editorial-everest-trekkers-hero');
   assert.match(await record.innerText(),/Agnes Kwong/);
   assert.match(await record.innerText(),/CC BY-SA 4.0/);
   assert.ok(await record.locator('a[href*="commons.wikimedia.org"]').count());
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   if(width===390) await p.screenshot({path:'.local/credits-mobile.png'});
   await p.goto(origin+'/experiences/trekking');
   const f=p.locator('#compare-treks'), region=f.getByLabel('Mountain region'), result=f.getByText(/^[0-5] routes? to explore$/);
   await p.waitForFunction(()=>!document.querySelector('#compare-treks select').disabled);
   await f.getByRole('button',{name:'Shortlist route: Ghorepani & Poon Hill'}).click();
   await region.selectOption('Annapurna');assert.equal(await result.textContent(),'2 routes to explore');
   await f.getByLabel('What draws you in?').selectOption('basecamp');assert.equal(await result.textContent(),'1 route to explore');
   await region.selectOption('Langtang');assert.equal(await result.textContent(),'0 routes to explore');
   await f.getByRole('button',{name:'Show all routes'}).click();assert.equal(await result.textContent(),'5 routes to explore');
   assert.equal(await f.getByRole('button',{name:'Shortlist route: Ghorepani & Poon Hill'}).getAttribute('aria-pressed'),'true');
   assert.equal(await region.inputValue(),'any');
   await region.focus();await p.keyboard.press('Home');await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');assert.equal(await region.inputValue(),'Annapurna');
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await p.goto(origin+'/treks/everest-base-camp');
   await p.getByRole('link',{name:'FAQs',exact:true}).click(); await p.waitForURL('**#questions');
   const faq=p.locator('#questions details').first();
   await faq.locator('summary').focus();await p.keyboard.press('Enter');assert.equal(await faq.getAttribute('open'),'');
   assert.equal(await p.locator('#questions details').count(),3);
   assert.equal(await p.locator('#quote article').count(),4);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   if([390,1440].includes(width)){
    await p.addScriptTag({path:require.resolve('../.local/browser/node_modules/axe-core/axe.min.js')});
    const issues=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(issues,[]);
    await p.locator('#quote').scrollIntoViewIfNeeded();await p.screenshot({path:'.local/quote-'+width+'.png'});
   }
   console.log(width+'px: credits, region filter, shortlist, quote and FAQ passed');await p.close();
  }
  const p=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
  for(const slug of ['poon-hill','annapurna-base-camp','langtang-valley','everest-base-camp','manaslu-circuit']){
   await p.goto(origin+'/treks/'+slug);assert.equal(await p.locator('#questions details').count(),3);
   await p.locator('#questions summary').first().click();assert.equal(await p.locator('#questions details').first().getAttribute('open'),'');
   await p.locator(`a[href="/photo-credits#treks-${slug}"]`).first().click();assert.equal(await p.locator('#treks-'+slug).count(),1);
  }
  console.log('Five route FAQ and exact credit links work without JS');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
