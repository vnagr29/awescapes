const assert = require("node:assert/strict");
const {chromium} = require("../.local/browser/node_modules/playwright");
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3193";
assert.match(origin,/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/);
(async()=>{
  const {default:binary}=await import("../.local/browser/node_modules/@sparticuz/chromium/build/index.js");
  const browser=await chromium.launch({executablePath:await binary.executablePath(),args:binary.args.filter(a=>a!=="--disable-web-security")});
  try{
    for(const width of [320,390,768,1024,1440]){
      for(const route of ["/guides","/guides/nepal"]){
        const page=await browser.newPage({viewport:{width,height:844},reducedMotion:"reduce"});
        const errors=[]; page.on("pageerror",e=>errors.push(e.message));
        await page.goto(origin+route);
        const nav=page.getByRole("navigation",{name:"Planning stages"});
        assert.equal(await nav.getByRole("link").count(),3);
        const sections=["choose-a-trail","prepare-for-the-trail","before-you-book"];
        for(const [i,id] of sections.entries()){
          const link=nav.getByRole("link").nth(i);
          const box=await link.boundingBox();assert.ok(box.width>=44&&box.height>=44);
          await link.focus(); await page.keyboard.press("Enter"); await page.waitForURL("**#"+id);
          const heading=page.locator("#"+id+"-heading");
          assert.equal(await heading.isVisible(),true);
          const y=await heading.evaluate(e=>e.getBoundingClientRect().top);
          assert.ok(y>=0&&y<400, "Heading visible after anchor: "+y);
          assert.equal(await page.locator("#"+id).getByRole("link").count(),[4,5,3][i]);
        }
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        if([390,1440].includes(width)){
          await page.addScriptTag({path:require.resolve("../.local/browser/node_modules/axe-core/axe.min.js")});
          assert.deepEqual(await page.evaluate(async()=> (await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>v.id)),[]);
          await page.screenshot({path:".local/guide-stages-"+(route.endsWith("nepal")?"nepal":"all")+"-"+width+".png",fullPage:true});
        }
        await page.getByRole("link",{name:/Travel insurance & rescue checks/}).click();
        await page.waitForURL("**/guides/nepal-trekking-seasons-permits#insurance");
        const insurance=page.getByRole("heading",{name:"Do I need travel insurance for trekking in Nepal?"});
        assert.equal(await insurance.isVisible(),true);
        assert.equal(await page.locator("#insurance article").count(),4);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        if ([390,1440].includes(width)) await page.locator("#insurance").screenshot({path:".local/insurance-"+width+".png"});
        await page.goto(origin+route);
        await page.getByRole("link",{name:/What to expect in teahouses/}).click();
        await page.waitForURL("**/guides/nepal-trekking-arrival#teahouses");
        const lodge=page.locator("#teahouses");
        assert.equal(await lodge.getByRole("heading",{name:"What are Nepal trekking teahouses like?"}).count(),1);
        assert.equal(await lodge.locator("article").count(),4);
        assert.equal(await lodge.getByRole("link",{name:"Nepal Tourism Board accommodation guidance"}).getAttribute("href"),"https://trade.ntb.gov.np/travel-essentials/accommodations/");
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        if ([390,1440].includes(width)) {
          await page.addScriptTag({path:require.resolve("../.local/browser/node_modules/axe-core/axe.min.js")});
          assert.deepEqual(await page.evaluate(async()=> (await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>v.id)),[]);
          await lodge.screenshot({path:".local/teahouses-"+width+".png"});
        }
        await page.goto(origin+route);
        await page.getByRole("link",{name:/Compare two trek quotes/}).click();
        await page.waitForURL("**/guides/trek-quote-worksheet#compare-costs");
        assert.equal(await page.locator("#compare-costs").count(),1);
        assert.deepEqual(errors,[]);
        await page.close();
      }
      console.log(width+"px both guide hubs: keyboard jumps, target visibility, section counts, quote link and no overflow/errors PASS");
    }
    const page=await browser.newPage({viewport:{width:390,height:844},javaScriptEnabled:false});
    await page.goto(origin+"/guides/nepal");
    await page.getByRole("navigation",{name:"Planning stages"}).getByRole("link",{name:"Prepare for the trail"}).click();
    await page.waitForURL("**#prepare-for-the-trail");
    await page.getByRole("link",{name:/Printable packing checklist/}).click();
    await page.waitForURL("**/guides/trekking-packing-checklist");
    await page.goto(origin+"/guides/nepal");
    await page.getByRole("link",{name:/What to expect in teahouses/}).click();
    await page.waitForURL("**/guides/nepal-trekking-arrival#teahouses");
    assert.equal(await page.locator("#teahouses article").count(),4);
    await page.goto(origin+"/guides#before-you-pack");
    assert.equal(await page.locator("#before-you-pack").count(),1);
    await page.close(); console.log("No-JS jump, packing navigation, existing guide card anchor PASS");
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
