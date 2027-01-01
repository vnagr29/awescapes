// Local production QA; requires optional playwright and axe-core in .local/browser.
// Test only the local site; no real enquiries are submitted.
const assert = require("node:assert/strict");
const { chromium } = require("../.local/browser/node_modules/playwright");
const routes = {
  "poon-hill": "Ghorepani & Poon Hill",
  "annapurna-base-camp": "Annapurna Base Camp",
  "langtang-valley": "Langtang Valley",
  "everest-base-camp": "Everest Base Camp",
  "manaslu-circuit": "Manaslu Circuit",
};
const origin = process.env.TEST_ORIGIN || "http://localhost:3193";
const target = /^(https?:\/\/localhost(?::\d+)?|https?:\/\/127\.0\.0\.1(?::\d+)?)$/;
assert.match(origin,target,"Test is for local preview only");
(async () => {
  const {default:binary}=await import("../.local/browser/node_modules/@sparticuz/chromium/build/index.js");
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || await binary.executablePath(), args:binary.args.filter(a=>a!=="--disable-web-security") });
  try {
    for (const width of [320,390,768,1024,1440]) {
      for (const [slug,name] of Object.entries(routes)) {
        const page = await browser.newPage({ viewport: { width,height:844 }, reducedMotion:"reduce", hasTouch:width<768 });
        await page.goto(origin+"/treks/"+slug);
        const quick=page.getByRole("navigation",{name:"Quick trek actions"});
        const sections=page.getByRole("navigation",{name:"On this route"});
        assert.equal(await sections.getByRole("link").count(),8);
        for(const link of await sections.getByRole("link").all()) {
          const box=await link.boundingBox();
          assert.ok(box.width>=44 && box.height>=44,"section target is at least 44 CSS px");
          const href=await link.getAttribute("href");
          assert.equal(await page.locator(href).count(),1);
        }
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        assert.equal(await quick.isVisible(),width<768);
        if (width<768) {
          const bounds=await quick.boundingBox();
          assert.ok(bounds.y>=0 && bounds.y+bounds.height<=845);
          for(const link of await quick.getByRole("link").all()) {
            const box=await link.boundingBox();
            assert.ok(box.width>=44 && box.height>=44);
          }
          await quick.getByRole("link",{name:"Compare trails"}).tap();
          await page.waitForURL("**#alternatives");
          const alt=await page.locator("#alternatives").boundingBox();
          assert.ok(alt.y>=60 && alt.y<bounds.y, "alternative heading is unobscured");
          await sections.getByRole("link",{name:"Altitude"}).focus();
          await page.keyboard.press("Enter");
          await page.waitForURL("**#altitude-orientation");
          const altitude=await page.locator("#altitude-orientation").boundingBox();
          assert.ok(altitude.y>=60 && altitude.y<bounds.y, "altitude heading is unobscured");
        }
        if([390,1440].includes(width)&&slug==="everest-base-camp"){
          await page.addScriptTag({path:require.resolve("../.local/browser/node_modules/axe-core/axe.min.js")});
          const issues=await page.evaluate(async()=> (await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
          assert.deepEqual(issues,[]);
          await page.screenshot({path:".local/trek-mobile-"+width+".png"});
        }
        const plan=width<768?quick.getByRole("link",{name:"Plan this trek"}):page.getByRole("link",{name:"Plan around this trek",exact:true});
        await plan.click();
        await page.waitForURL("**/plan-your-trip?experience=*");
        assert.equal(await page.getByLabel("Experience or destination").inputValue(),name);
        assert.equal(await page.getByRole("region",{name:"Route planning context"}).count(),1);
        assert.equal(await page.getByRole("navigation",{name:"Quick trek actions"}).count(),0);
        await page.close();
      }
      console.log(width+"px: all five routes, eight jump targets, appropriate quick actions, navigation and prefilled planning passed");
    }
    const narrow=await browser.newPage({viewport:{width:667,height:375}});
    await narrow.goto(origin+"/treks/everest-base-camp");
    assert.equal(await narrow.getByRole("navigation",{name:"Quick trek actions"}).isVisible(),false);
    await narrow.close();
    const noJS=await browser.newPage({viewport:{width:390,height:844},javaScriptEnabled:false});
    for (const [slug] of Object.entries(routes)) {
      await noJS.goto(origin+"/treks/"+slug);
      await noJS.getByRole("navigation",{name:"Quick trek actions"}).getByRole("link",{name:"Compare trails"}).click();
      await noJS.waitForURL("**#alternatives");
      assert.equal(await noJS.locator("#alternatives").count(),1);
      await noJS.getByRole("navigation",{name:"Quick trek actions"}).getByRole("link",{name:"Plan this trek"}).click();
      await noJS.waitForURL("**/plan-your-trip?experience=*");
    }
    await noJS.close();
    console.log("Short viewport hides fixed dock; all five no-JS comparison and planning paths pass");
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exit(1)});
