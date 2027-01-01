// Optional browser regression check, against a local preview at port 3197.
// Install dev-only browser packages under .local/browser, as documented in check-route-interest-browser.cjs.
const assert = require('node:assert/strict');
const { chromium } = require('../.local/browser/node_modules/playwright');
(async () => {
  const {default: binary} = await import('../.local/browser/node_modules/@sparticuz/chromium/build/index.js');
  const browser = await chromium.launch({executablePath:await binary.executablePath(),args:binary.args.filter(a=>a!=='--disable-web-security')});
  const origin = 'http://localhost:3197';
  const finder = '/experiences/trekking';
  const examples = [
    ['poon-hill','Forest & mountain views','forest',2],
    ['annapurna-base-camp','Iconic base camps','basecamp',2],
    ['langtang-valley','Villages & valleys','villages',4],
    ['everest-base-camp','Iconic base camps','basecamp',2],
    ['manaslu-circuit','Remote high passes','remote',1],
  ];
  try {
    for (const width of [320,390,768,1024,1440]) {
      const page = await browser.newPage({viewport:{width,height:850}});
      for (const [slug,label,value,count] of examples) {
        await page.goto(origin+'/treks/'+slug);
        const nav = page.getByRole('navigation',{name:'Explore similar route characters'});
        const link = nav.getByRole('link',{name:label+' →'});
        assert.ok((await link.boundingBox()).height >= 44);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        await link.focus();
        await page.keyboard.press('Enter');
        await page.waitForURL('**'+finder+'?interest='+value+'#compare-treks');
        await page.waitForFunction(value=>document.querySelector('#compare-treks select:nth-of-type(1)') !== null && Array.from(document.querySelectorAll('#compare-treks select')).some(s=>s.value===value && !s.disabled),value);
        const section=page.locator('#compare-treks');
        assert.equal(await section.getByLabel('What draws you in?').inputValue(),value);
        assert.equal(await section.getByRole('link',{name:'Explore route guide →'}).count(),count);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        await section.getByRole('button',{name:'Reset filters'}).click();
        assert.equal(await section.getByRole('link',{name:'Explore route guide →'}).count(),5);
      }
      console.log(width+'px: 5 guide keyboard links, correct filters/reset, no overflow PASS');
      await page.close();
    }
    const page=await browser.newPage({viewport:{width:390,height:844}});
    for (const value of ['constructor','__proto__','unknown','']) {
      await page.goto(origin+finder+'?interest='+encodeURIComponent(value));
      await page.waitForFunction(()=>!document.querySelector('#compare-treks select').disabled);
      assert.equal(await page.getByLabel('What draws you in?').inputValue(),'any');
      assert.equal(await page.locator('#compare-treks').getByRole('link',{name:'Explore route guide →'}).count(),5);
    }
    await page.goto(origin+finder+'?interest=forest&shortlist=manaslu-circuit#compare-treks');
    await page.waitForFunction(()=>!document.querySelector('#compare-treks select').disabled);
    assert.equal(await page.getByLabel('What draws you in?').inputValue(),'forest');
    assert.equal(await page.locator('#trek-shortlist h4').textContent(),'Manaslu Circuit');
    await page.addScriptTag({path:require.resolve('../.local/browser/node_modules/axe-core/axe.min.js')});
    const violations=await page.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
    assert.deepEqual(violations,[]);
    console.log('Invalid interests fall back to all guides; valid interest retains shortlist; axe 390px PASS');
    await page.close();
    const disabled=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
    await disabled.goto(origin+'/treks/poon-hill');
    await disabled.getByRole('navigation',{name:'Explore similar route characters'}).getByRole('link',{name:'Forest & mountain views →'}).click();
    assert.equal(await disabled.getByLabel('What draws you in?').isDisabled(),true);
    assert.equal(await disabled.locator('#compare-treks').getByRole('link',{name:'Explore route guide →'}).count(),5);
    console.log('No-JS deep link, all five route links and disabled filter PASS');
    await disabled.close();
  } finally {await browser.close();}
})().catch(error=>{ console.error(error); process.exit(1); });
