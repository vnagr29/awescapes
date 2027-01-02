// Optional local browser check: use npm install --prefix .local/browser @sparticuz/chromium playwright axe-core.
// Run against a local production-mode preview at port 3193. No external requests or personal data.
const assert=require('node:assert/strict');
const {chromium}=require('../.local/browser/node_modules/playwright');
(async()=>{
  const {default:binary}=await import('../.local/browser/node_modules/@sparticuz/chromium/build/index.js');
  const browser=await chromium.launch({executablePath:await binary.executablePath(),args:binary.args.filter(a=>a!=='--disable-web-security')});
  const url='http://localhost:3193/experiences/trekking';
  try {
    for(const width of [320,390,768,1024,1440]){
      const p=await browser.newPage({viewport:{width,height:850}});
      await p.goto(url);
      const section=p.locator('#compare-treks');
      const character=section.getByLabel('What draws you in?');
      const time=section.getByLabel('Time on your hands');
      const effort=section.getByLabel('Type of effort');
      const result=section.getByText(/^[0-5] routes? to explore$/);
      await character.waitFor();
      await p.waitForFunction(()=>!document.querySelector('#compare-treks select').disabled);
      assert.equal(await result.textContent(),'5 routes to explore');
      await section.getByRole('button',{name:'Shortlist route: Ghorepani & Poon Hill'}).click();
      await character.selectOption('basecamp');
      assert.equal(await result.textContent(),'2 routes to explore');
      assert.equal(await section.getByRole('button',{name:'Shortlist route: Ghorepani & Poon Hill'}).count(),0);
      assert.equal(await section.locator('#trek-shortlist h4').textContent(),'Ghorepani & Poon Hill');
      await time.selectOption('long');
      assert.equal(await result.textContent(),'1 route to explore');
      assert.equal(await section.getByRole('button',{name:'Shortlist route: Everest Base Camp'}).count(),1);
      await effort.selectOption('intro');
      assert.equal(await result.textContent(),'0 routes to explore');
      await section.getByRole('button',{name:'Show all routes'}).click();
      assert.equal(await result.textContent(),'5 routes to explore');
      assert.equal(await section.getByRole('button',{name:'Shortlist route: Ghorepani & Poon Hill'}).getAttribute('aria-pressed'),'true');
      await character.selectOption('remote');
      assert.equal(await result.textContent(),'1 route to explore');
      assert.equal(await section.getByRole('button',{name:'Shortlist route: Manaslu Circuit'}).count(),1);
      await section.getByRole('button',{name:'Reset filters'}).click();
      await character.focus();
      await p.keyboard.press('Home');
      await p.keyboard.press('ArrowDown');
      await p.keyboard.press('Enter');
      assert.equal(await character.inputValue(),'forest');
      assert.equal(await result.textContent(),'2 routes to explore');
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      if([390,1440].includes(width)){
        await p.addScriptTag({path:require.resolve('../.local/browser/node_modules/axe-core/axe.min.js')});
        const violations=await p.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
        assert.deepEqual(violations,[]);
        await p.keyboard.press('Escape'); await character.blur(); await section.getByRole('group',{name:'Filter route guides'}).scrollIntoViewIfNeeded();
        await p.screenshot({path:'.local/route-interest-'+width+'.png'});
      }
      console.log(width+'px combined filters, retained shortlist, keyboard, overflow PASS');
      await p.close();
    }
    const p=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
    await p.goto(url);
    const section=p.locator('#compare-treks');
    assert.equal(await section.getByLabel('What draws you in?').isDisabled(),true);
    assert.equal(await section.getByRole('link',{name:'Explore route guide →'}).count(),5);
    assert.equal(await section.getByRole('list',{name:'Route character',exact:true}).count(),5);
    console.log('No-JS five route guides and static tags PASS');
    await p.close();
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
