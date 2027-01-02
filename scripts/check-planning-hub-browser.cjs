// Hosted-mode planning hub QA using a local production server only.
const assert=require("node:assert/strict");
const {chromium}=require("../.local/browser/node_modules/playwright");
const origin=process.env.TEST_ORIGIN||"http://127.0.0.1:3193";
assert.match(origin,/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/);
(async()=>{
  const {default:binary}=await import("../.local/browser/node_modules/@sparticuz/chromium/build/index.js");
  const browser=await chromium.launch({executablePath:await binary.executablePath(),args:binary.args.filter(a=>a!=="--disable-web-security")});
  try{
    for(const width of [320,390,768,1024,1440]){
      const p=await browser.newPage({viewport:{width,height:844},reducedMotion:"reduce"});
      const errors=[];p.on("pageerror",e=>errors.push(e.message));
      const unsafe=[];p.on("request",r=>{if(!["GET","HEAD","OPTIONS"].includes(r.method()))unsafe.push(r.url())});
      await p.goto(origin+"/treks/everest-base-camp");
      const plan=width<768?p.getByRole("navigation",{name:"Quick trek actions"}).getByRole("link",{name:"Plan this trek"}):p.getByRole("link",{name:"Plan around this trek",exact:true});
      await plan.click();await p.waitForURL("**/plan-your-trip?experience=*");
      const panel=p.getByRole("region",{name:"Your next four steps"});
      assert.equal(await panel.getByRole("link").count(),4);
      assert.equal(await panel.getByRole("link",{name:"Is this route for me?"}).getAttribute("href"),"/treks/everest-base-camp#fit");
      assert.equal(await panel.getByRole("link",{name:"Check season & permits"}).getAttribute("href"),"/guides/nepal-trekking-seasons-permits#everest-base-camp");
      assert.equal(await p.getByLabel("Experience or destination").isVisible(),false);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      for(const link of await panel.getByRole("link").all()){
        const box=await link.boundingBox();assert.ok(box.width>=44&&box.height>=44);
      }
      if([390,1440].includes(width)){
        await p.addScriptTag({path:require.resolve("../.local/browser/node_modules/axe-core/axe.min.js")});
        assert.deepEqual(await p.evaluate(async()=> (await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>v.id)),[]);
        await p.screenshot({path:".local/planning-hub-"+width+".png",fullPage:true});
      }
      const summary=p.getByText("View disabled enquiry form",{exact:true});
      await summary.focus();await p.keyboard.press("Enter");
      assert.equal(await p.getByLabel("Experience or destination").inputValue(),"Everest Base Camp");
      assert.equal(await p.getByLabel("Experience or destination").isDisabled(),true);
      assert.equal(await p.getByRole("button",{name:"Enquiries not enabled"}).isDisabled(),true);
      await summary.click();
      await panel.getByRole("link",{name:"Open quote worksheet"}).click();
      await p.waitForURL("**/guides/trek-quote-worksheet#compare-costs");
      assert.equal(await p.locator("#compare-costs").count(),1);
      assert.deepEqual(unsafe,[]);assert.deepEqual(errors,[]);
      await p.close();
      console.log(width+"px route-to-planning, four links, disclosure, disabled controls, quote navigation, no overflow/mutations OK");
    }
    const p=await browser.newPage({viewport:{width:390,height:844},javaScriptEnabled:false});
    await p.goto(origin+"/day-trips/jamacho");
    await p.getByRole("navigation",{name:"Quick day trip actions"}).getByRole("link",{name:"Plan this outing"}).click();
    await p.waitForURL("**/plan-your-trip?experience=*");
    const day=p.getByRole("region",{name:"Your next four steps"});
    assert.equal(await day.getByRole("link",{name:"Review access checks"}).getAttribute("href"),"/day-trips/jamacho#access");
    assert.equal(await day.getByRole("link").count(),4);
    await p.getByText("View disabled enquiry form",{exact:true}).click();
    assert.equal(await p.getByRole("button",{name:"Enquiries not enabled"}).isDisabled(),true);
    await day.getByRole("link",{name:"Review access checks"}).click();
    await p.waitForURL("**/day-trips/jamacho#access");
    await p.goto(origin+"/plan-your-trip");
    assert.equal(await p.getByRole("region",{name:"Your next four steps"}).getByRole("link",{name:"Compare five treks"}).getAttribute("href"),"/experiences/trekking#compare-treks");
    await p.close();
    console.log("No-JS day trip tailored links + disabled form + generic planner PASS");
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
