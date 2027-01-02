// Optional local-only browser smoke test; requires playwright, axe-core,
// and @sparticuz/chromium installed under .local/browser.
// Start the local build on 3193 (enabled) and 3194 (disabled).
const assert=require("node:assert/strict");
const fs=require("node:fs/promises");
const {chromium}=require("../.local/browser/node_modules/playwright");
(async()=>{
const {default:binary}=await import("../.local/browser/node_modules/@sparticuz/chromium/build/index.js");
const browser=await chromium.launch({executablePath:await binary.executablePath(),args:binary.args.filter(a=>a!=="--disable-web-security")});
const origin="http://localhost:3193";
try {
for (const width of [320,390,768,1024,1440]) {
const page=await browser.newPage({viewport:{width,height:900}});
const errors=[];page.on("pageerror",e=>errors.push(e.message));
const requests=[];let loseReply=true;
await page.route("**/api/inquiries",async route=>{
 requests.push(route.request().postDataJSON());
 if(loseReply){loseReply=false;const actual=await route.fetch();assert.equal(actual.status(),201);await route.abort("failed");}
 else await route.continue();
});
await page.goto(origin+"/plan-your-trip?experience=Langtang%20Valley");
await page.locator("fieldset:not([disabled])").waitFor();
assert.equal(await page.locator('[name="experience"]').inputValue(),"Langtang Valley");
await page.getByLabel("Name (required)").fill("Local browser test");
await page.getByLabel("Email (required)").fill("sample@example.invalid");
await page.getByLabel("What would you love to experience? (required)").fill("Original sample question");
await page.getByRole("button",{name:"Save local inquiry"}).click();
await page.locator(".form-note [role=alert]").waitFor();
assert.match(await page.locator(".form-note [role=alert]").innerText(),/could not confirm/);
assert.equal(await page.locator('[name="message"]').inputValue(),"Original sample question");
if(width===320 || width===390 || width===1440){
 await page.getByLabel("What would you love to experience? (required)").fill("Edited sample question");
 await page.getByRole("button",{name:"Save local inquiry"}).click();
 await page.getByRole("button",{name:"Prepare separate local enquiry"}).waitFor();
 assert.match(await page.locator(".form-note [role=alert]").innerText(),/earlier version/);
 assert.equal(requests[0].id,requests[1].id);
 assert.equal(await page.locator('[name="message"]').inputValue(),"Edited sample question");
 await page.addScriptTag({path:require.resolve("../.local/browser/node_modules/axe-core/axe.min.js")});
 const violations=await page.evaluate(async()=> (await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
 assert.deepEqual(violations,[],"Conflict state accessibility");
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"No horizontal overflow");
 await page.getByRole("button",{name:"Prepare separate local enquiry"}).focus();
 await page.keyboard.press("Enter");
 assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"submit");
 assert.equal(await page.locator('[name="message"]').inputValue(),"Edited sample question");
 await page.getByRole("button",{name:"Save local inquiry"}).click();
 await page.getByText("Your inquiry was saved locally.").waitFor();
 assert.notEqual(requests[0].id,requests[2].id);
 assert.equal(JSON.parse(await fs.readFile(".local/inquiries/"+requests[0].id+".json","utf8")).message,"Original sample question");
 assert.equal(JSON.parse(await fs.readFile(".local/inquiries/"+requests[2].id+".json","utf8")).message,"Edited sample question");
} else {
 await page.getByRole("button",{name:"Save local inquiry"}).click();
 await page.getByText("Your inquiry was saved locally.").waitFor();
 assert.equal(requests[0].id,requests[1].id);
}
assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("role")),"status");
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
assert.deepEqual(errors,[]);
console.log(width+"px: lost-response retry/receipt, form preservation and focus verified");
await page.close();
}
const disabled=await browser.newPage({viewport:{width:390,height:844}});
await disabled.goto("http://localhost:3194/plan-your-trip?experience=Langtang%20Valley");
assert.ok(await disabled.getByRole("button",{name:"Enquiries not enabled"}).isDisabled());
assert.ok(await disabled.locator('[name="message"]').isDisabled());
const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
const nojsPage=await nojs.newPage();await nojsPage.goto(origin+"/plan-your-trip?experience=Langtang%20Valley");
assert.ok(await nojsPage.getByRole("button",{name:"Save local inquiry"}).isDisabled());assert.equal(await nojsPage.locator('[name="experience"]').inputValue(),"Langtang Valley");
console.log("Hosted and no-JS form remain disabled");
} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
