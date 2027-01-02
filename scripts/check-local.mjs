import assert from "node:assert/strict";
import { readFile, mkdir, rmdir, readdir, stat } from "node:fs/promises";

const origin = process.env.TEST_ORIGIN || "http://localhost:3000";
const hosted = process.env.TEST_HOSTED === "true";
const productionIndexing = process.env.TEST_INDEXING === "true";
const canonicalOrigin = process.env.TEST_CANONICAL_ORIGIN || (hosted ? origin : "http://localhost:3000");
const indexPaths = new Set(productionIndexing ? JSON.parse(await readFile(new URL("../src/data/indexable-paths.json", import.meta.url), "utf8")) : []);
function checkRobots(html, route) {
  const value = html.match(/name="robots" content="([^"]+)"/)?.[1];
  assert.ok(value, route + " has robots metadata");
  assert.equal(value.includes("noindex"), !indexPaths.has(route), route + " matches editorial indexing policy");
}
const routes = ["/", "/experiences", "/destinations", "/destinations/nepal", "/travel-abroad", "/stories", "/guides", "/about", "/responsible-travel", "/reviews", "/plan-your-trip", "/contact", "/faqs"];
const linkedPaths = new Set();
for (let index = 0; index < routes.length; index++) {
  const route = routes[index];
  const response = await fetch(origin + route);
  assert.equal(response.status, 200, `${route} should load`);
  const html = await response.text();
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${route} has one HTML H1`);
  assert.match(html, /<title>[^<]+<\/title>/, `${route} has a title`);
  assert.match(html, /name="description"/, `${route} has a description`);
  assert.match(html, /rel="canonical"/, `${route} has a canonical`);
  assert.match(html, /<main id="main" tabindex="-1">/, `${route} supports keyboard skip-link focus`);
  if (hosted) assert.ok(html.includes(`rel="canonical" href="${canonicalOrigin}${route === "/" ? "" : route}"`) || (route === "/" && html.includes(`rel="canonical" href="${canonicalOrigin}/"`)), `${route} canonical matches staging origin`);
  for (const match of html.matchAll(/href="(\/[^" ]*)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    const pathname = href.split(/[?#]/)[0];
    if (pathname.startsWith("/_next") || pathname.endsWith(".svg")) continue;
    if (!linkedPaths.has(pathname)) {
      linkedPaths.add(pathname);
      if (!routes.includes(pathname)) routes.push(pathname);
    }
  }
  if (route === "/") {
    for (const text of ["Trekking in Nepal,", "one trail at a time", "Discover Himalayan treks", "Find your trail", "Find a trek that fits", "Explore treks", "Annapurna trail days", "Everest region trekking", "Website preview", "AI-generated concept imagery", "Sample journey ideas", "Compare all five routes", "Two more routes to discover", "Trekking packing checklist"]) assert.ok(html.includes(text), `Homepage HTML contains ${text}`);
    for (const slug of ["poon-hill","annapurna-base-camp","langtang-valley","everest-base-camp","manaslu-circuit"]) assert.ok(html.includes(`href="/treks/${slug}"`), `Homepage links to ${slug}`);
    assert.equal((html.match(/data-trek-photo=/g)||[]).length,3,"Homepage includes three credited route photographs");
    assert.match(html,/href="\/photo-credits#editorial-everest-trekkers-hero"/,"Hero links to its complete credit record");
    assert.match(html,/Documentary photograph for preview review; not an AweEscapes trip or a current trail report/,"Hero disclosure distinguishes history from operator evidence");
    assert.match(html,/data-photo-credit="\/images\/editorial\/everest-trekkers-hero.webp"/);
    assert.ok(!html.includes("resized and display-cropped"),"Long attribution text no longer in homepage");
    assert.ok(html.includes("Photo credit: Trekkers in the Everest region"),"Hero credit link identifies the image");
    assert.equal((html.match(/data-photo-credit=/g)||[]).length,13,"Hero, five destination, two day trip, two journey, and three supporting photographs credited on home");
    assert.match(html,/w=1440&amp;q=75 1440w/,"Responsive hero has a 1440px source candidate");
    assert.match(html,/w=400&amp;q=75 400w/,"Responsive route cards have a 400px source candidate");
  }
  if (route === "/experiences/trekking") {
    for (const text of ["Five trails.", "Ghorepani &amp; Poon Hill", "Annapurna Base Camp", "Langtang Valley", "Everest Base Camp", "Manaslu Circuit", "Reset filters", "CDC altitude travel guidance", "Destination reference"]) assert.ok(html.includes(text), `Trek comparison contains ${text}`);
    assert.match(html, /href="#compare-treks"/, "Masthead jumps to route comparison");
    assert.match(html,/id="trek-shortlist"/,"Shortlist target exists in initial HTML");
    assert.match(html,/Your trekking shortlist/,"Shortlist is discoverable before hydration");
    assert.equal((html.match(/data-trek-photo=/g)||[]).length,5,"Five credited route photos in initial HTML");
    for(const slug of ["poon-hill","annapurna-base-camp","langtang-valley","everest-base-camp","manaslu-circuit"]) assert.ok(html.includes(`href="/photo-credits#treks-${slug}"`),"Route source and license linked");
    assert.match(html,/Mountain region/,"Region filter present");
  checkRobots(html, route);
  }
  const discoveryCredits = {"/destinations":6,"/destinations/nepal":14,"/experiences":9,"/about":1,"/tailor-made":1} [route];
  if (discoveryCredits !== undefined) assert.equal((html.match(/data-photo-credit=/g)||[]).length,discoveryCredits,"Documentary masthead and discovery cards credited");
  if (route.startsWith("/experiences/")) {
    assert.equal((html.match(/data-photo-credit=/g)||[]).length,3,"Each collection or concept has three credited context photographs");
    assert.match(html,/not a confirmed offer|not confirmed AweEscapes trips/);
  }
  if (route.startsWith("/destinations/nepal/")) {
    assert.equal((html.match(/data-photo-credit=/g)||[]).length,({ "annapurna-region":4,"everest-region":4,"kathmandu-valley":5,"pokhara":5,"chitwan":5 })[route.split("/").at(-1)],"Destination masthead, journey cards and related regions credited");
    assert.match(html,/Credited location photos show real places/);
    for (const section of ["overview","planning","questions","references"]) assert.match(html,new RegExp('id="'+section+'"'),"Destination has distinct original orientation");
    assert.equal((html.match(/<section id="questions">([\s\S]*?)<\/section>/)?.[1].match(/<details(?:\s|>)/g)||[]).length,2,"Two destination-specific native FAQs");
    assert.match(html,/Geographic background reviewed 31 December 2026/);
    const expected = {
      "kathmandu-valley": ["/guides/nepal-trekking-arrival","/destinations/nepal/everest-region","/destinations/nepal/pokhara","https://ntb.gov.np/en/kathmandu-valley"],
      "pokhara": ["/guides/nepal-trekking-arrival#poon-hill","/destinations/nepal/annapurna-region","/destinations/nepal/kathmandu-valley","https://ntb.gov.np/en/pokhara"],
      "annapurna-region": ["/guides/nepal-trekking-seasons-permits#poon-hill","/guides/nepal-trekking-seasons-permits#annapurna-base-camp","/destinations/nepal/pokhara","https://ntb.gov.np/annapurnaregion"],
      "everest-region": ["/guides/nepal-trekking-arrival#lukla","/guides/nepal-trekking-seasons-permits#everest-base-camp","/destinations/nepal/kathmandu-valley","https://ntb.gov.np/en/everest"],
      "chitwan": ["/responsible-travel","/guides/nepal-trekking-arrival","/destinations/nepal/pokhara","https://ntb.gov.np/chitwan"],
    }[route.split("/").at(-1)];
    for (const href of expected) assert.ok(html.includes('href="'+href+'"'),"Relevant source or planning link: "+href);
  }
  if (route === "/guides/one-week-nepal-trekking") {
    for (const value of ["Kathmandu-based week","Pokhara foothill week","Short guided multi-day trek","id=\"calendar-plans\"","id=\"time-check\"","/day-trips#kathmandu","/day-trips#pokhara","/guides/trek-quote-worksheet","/treks/poon-hill"]) assert.ok(html.includes(value), "One-week guide contains " + value);
  }
  if (route === "/guides/solo-or-group-trekking-nepal") {
    for (const value of ["Join a guided group","Private guided trek","Travel with your own friends","Five questions to take to any trekking operator","id=\"compare\"","id=\"questions\"","/guides/trek-quote-worksheet","/guides/nepal-trekking-seasons-permits"]) assert.ok(html.includes(value), "Solo/group guide contains " + value);
  }
  if (route === "/destinations/nepal") for (const value of ["Build a journey around your trek","01 · ARRIVE","02 · WALK","03 · UNWIND","/guides/nepal-trekking-seasons-permits"]) assert.ok(html.includes(value),"Nepal journey hub: "+value);
  const regionalGuideSlugs = {
    "/destinations/nepal": ["poon-hill","annapurna-base-camp","langtang-valley","everest-base-camp","manaslu-circuit"],
    "/destinations/nepal/annapurna-region": ["poon-hill","annapurna-base-camp"],
    "/destinations/nepal/everest-region": ["everest-base-camp"],
  }[route];
  if (regionalGuideSlugs) {
    assert.match(html, /id="trek-routes"/, "Real routes have a dedicated destination section");
    assert.match(html, /href="#trek-routes"/, "Masthead jumps to the real route section");
    assert.equal((html.match(/data-trek-photo=/g)||[]).length, regionalGuideSlugs.length, "Regional images match the real routes");
    for (const slug of regionalGuideSlugs) assert.ok(html.includes(`href="/treks/${slug}"`), `Destination links to ${slug}`);
    assert.match(html, /not operating itineraries or confirmed departures/, "Editorial routes distinguished from trip inventory");
  }
  if (route.startsWith("/treks/")) {
    const destination = ["/treks/poon-hill","/treks/annapurna-base-camp"].includes(route) ? "annapurna-region" : route === "/treks/everest-base-camp" ? "everest-region" : "";
    assert.ok(html.includes(`href="/destinations/nepal${destination ? "/" + destination : ""}"`), "Route links back to the relevant destination");
  }
  if(route === "/day-trips") {
    for(const slug of ["jamacho","sundarijal","nagarkot","sarangkot","peace-pagoda","australian-camp"]) {
      assert.ok(html.includes('href="/day-trips/'+slug+'"'),"Day trip card link");
      assert.ok(html.includes('href="/photo-credits#day-trips-'+slug+'"'),"Matching photo record");
    }
    assert.ok(html.includes('id="kathmandu"') && html.includes('id="pokhara"'));
  }
  if(route.startsWith("/day-trips/")) {
    const slug=route.split("/").at(-1);
    assert.ok(html.includes('id="day-outline"') && html.includes('id="access"') && html.includes('id="prepare"') && html.includes('id="references"'));
    assert.ok(html.includes('href="/photo-credits#day-trips-'+slug+'"'));
    assert.ok(html.includes('aria-label="Quick day trip actions"'));
    assert.ok(html.includes("not a confirmed tour or bookable itinerary"));
    if(slug==="jamacho") assert.ok(html.includes("protected national park with controlled visitor access") && html.includes("not a public military facility"));
  }
  if(route === "/photo-credits") {
    assert.equal((html.match(/id="(?:treks|regions|editorial|day-trips)-[^"]+"/g)||[]).length,18,"All eighteen documentary image records");
    for(const term of ["Agnes Kwong","Vyacheslav Argenberg","Nrik kiran","CC BY-SA 4.0","CC BY 4.0","CC0 1.0","resized and display-cropped","commons.wikimedia.org","creativecommons.org"]) assert.ok(html.includes(term), "Complete credit record: "+term);
  }
  if (route === "/faqs") {
    for (const section of ["choosing","preparing","arrangements","preview-status"]) assert.ok(html.includes(`id="${section}"`) && html.includes(`href="#${section}"`), "FAQ topic has native anchor");
    assert.equal((html.match(/data-trek-faq=/g)||[]).length,12,"Twelve trekking FAQ answers in initial HTML");
    for (const phrase of ["Traveling without your own companions", "AweEscapes has no confirmed departures", "No availability, prices or live enquiry delivery", "What is ready on AweEscapes?"]) assert.ok(html.includes(phrase), "FAQ makes operational status explicit");
    for (const href of ["/treks/poon-hill","/guides/nepal-trekking-seasons-permits","/guides/nepal-trekking-arrival","/guides/trekking-packing-checklist","/responsible-travel","/privacy"]) assert.ok(html.includes(`href="${href}"`), "FAQ links further guidance");
  }
  if (route === "/responsible-travel") {
    assert.equal((html.match(/<strong>Ask before booking:<\/strong>/g)||[]).length,5,"Five responsible-travel operator questions");
    assert.match(html,/not claims of AweEscapes operating practices/);
    assert.match(html,/id="porter-welfare"/);
    assert.equal((html.match(/<strong>Ask:<\/strong>/g)||[]).length,4,"Four guide and porter welfare questions");
    assert.match(html,/www.ippg.net\/tx\/guidelines\//);
    assert.match(html,/trade.ntb.gov.np\/travel-essentials\/responsible-tourism/);
  }
  if (route === "/guides") {
    assert.match(html,/id="trek-planning"/,"Guide index highlights trek planning");
    for (const target of ["/experiences/trekking#compare-treks","/guides/nepal-trekking-seasons-permits","/guides/nepal-trekking-arrival","/guides/trekking-packing-checklist","/faqs"]) assert.ok(html.includes('href="'+target+'"'),"Guide index links critical resource "+target);
    assert.ok(html.indexOf("Start with the trek essentials") < html.indexOf("More travel planning advice"),"Real resources precede sample travel articles");
  }
  if (["/stories","/stories/a-journey-around-a-table"].includes(route)) assert.match(html,/data-photo-credit="\/images\/editorial\/dal-bhat.webp"/,"Food story uses real food photography");
  if (["/about","/guides","/guides/your-first-nepal-journey"].includes(route)) assert.match(html,/data-photo-credit="\/images\/editorial\/langtang-trekker.webp"/,"Human-scale trail photograph credited");
  const editorialCredits = {
    "/guides":6, "/guides/nepal":1, "/stories":3,
    "/guides/your-first-nepal-journey":1, "/guides/choose-your-travel-pace":1,
    "/guides/before-you-pack":1, "/guides/choosing-a-nepal-trek":1,
    "/guides/nepal-itinerary-planning":1, "/stories/the-space-between-plans":1,
    "/guides/planning-an-overseas-holiday":0, "/stories/a-journey-around-a-table":1,
  }[route];
  if (editorialCredits !== undefined) {
    assert.equal((html.match(/data-photo-credit=/g)||[]).length, editorialCredits,"Correct editorial photo attribution count");
    if (editorialCredits) assert.ok(html.includes('href="/photo-credits#'),"Documentary source record linked");
    if (!editorialCredits || route==="/guides") assert.match(html,/AI-generated concept illustration/,"Concept illustrations explicitly labeled");
  }
  const editorialNextSteps = {
    "/guides/your-first-nepal-journey":"/guides/nepal-trekking-arrival",
    "/guides/choose-your-travel-pace":"/experiences/trekking#compare-treks",
    "/guides/before-you-pack":"/guides/trekking-packing-checklist",
    "/guides/choosing-a-nepal-trek":"/experiences/trekking#compare-treks",
    "/guides/nepal-itinerary-planning":"/faqs#arrangements",
    "/stories/the-space-between-plans":"/destinations/nepal/pokhara",
    "/stories/a-journey-around-a-table":"/responsible-travel",
  }[route];
  if (editorialNextSteps) assert.ok(html.includes("Put this into practice") && html.includes('href="'+editorialNextSteps+'"'),"Practical next step linked");
  if (route==="/experiences/annapurna-trail-days" || route==="/experiences/everest-region-trek") {
    assert.match(html,/This concept is not a trekking itinerary/);
    assert.ok(html.includes('href="/treks/'+(route.includes("annapurna")?"poon-hill":"everest-base-camp")+'"'));
    assert.match(html,/Arrangements to confirm before booking/);
  }
  if (route === "/guides/best-short-treks-nepal") {
    assert.match(html,/id="prepare-fitness"/);
    assert.match(html,/href="#prepare-fitness"/);
    for (const text of ["Build a walking habit","Practice different surfaces","Try the gear before travel","Plan consecutive walking days","Fitness is not acclimatization."]) assert.ok(html.includes(text), "First-trek preparation guidance");
  }
  if (route === "/guides/nepal") assert.match(html,/href="\/faqs"/,"Planning hub links FAQ");
  if (route === "/experiences/trekking") assert.match(html,/href="\/faqs#choosing"/,"Route finder links choosing FAQ");
  if (route === "/plan-your-trip") assert.match(html,/href="\/faqs#arrangements"/,"Planning form links quote checklist FAQ");
  if (route === "/guides/nepal") assert.match(html, /href="\/experiences\/trekking#compare-treks"/, "Nepal guide hub links to route comparison");
  if (route.startsWith("/treks/")) {
    for (const text of ["How the route unfolds","Is this trek for you?", "Before you set off","Route references","Editorial preview","BreadcrumbList"]) assert.ok(html.includes(text), `Route guide contains ${text}`);
    assert.ok(html.includes(`rel="canonical" href="`) && html.includes(route), "Route guide canonical");
    for (const term of ['id="altitude-orientation"','href="#altitude-orientation"',"Selected altitude landmarks","not a continuous elevation profile","not just the high point","Do not use the gaps between these bars as daily ascent targets","Elevation references, checked 31 December 2026"]) assert.ok(html.includes(term), `Altitude orientation contains ${term}`);
    const altitudeFacts = {
      "/treks/poon-hill":["2,834","3,210","rural-tourism.pdf#page=165"],
      "/treks/annapurna-base-camp":["2,170","3,200","3,700","4,130","ACAP_Annual_report_2024-2025.pdf#page=103"],
      "/treks/langtang-valley":["1,420","2,581","3,307","3,800","natural-treasures-of-nepal-insides.pdf#page=29"],
      "/treks/everest-base-camp":["3,500","3,867","4,250","5,350","tengboche-monastery--solu"],
      "/treks/manaslu-circuit":["1,370","3,830","5,160","5,106","Annual%20Report_2012.pdf#page=15","natural-treasures-of-nepal-insides.pdf#page=59"],
    };
    for (const fact of altitudeFacts[route]) assert.ok(html.includes(fact), `Altitude orientation includes ${fact}`);
    const pairs = {"poon-hill":["annapurna-base-camp","langtang-valley"],"annapurna-base-camp":["poon-hill","langtang-valley"],"langtang-valley":["annapurna-base-camp","poon-hill"],"everest-base-camp":["manaslu-circuit","annapurna-base-camp"],"manaslu-circuit":["everest-base-camp","langtang-valley"]};
    const slug=route.split("/").pop();
    assert.ok(html.includes('id="alternatives"') && html.includes('href="#alternatives"'));
    assert.equal((html.match(/data-alternate=/g)||[]).length,2,"Two distinct alternate-route cards in initial HTML");
    for (const other of pairs[slug]) {
      assert.ok(html.includes(`data-alternate="${other}"`), "Alternate route is correct");
      assert.ok(html.includes(`href="/experiences/trekking?shortlist=${encodeURIComponent(slug+","+other)}#trek-shortlist"`),"Pair selection link uses exact route slugs");
    }


  }
  if (route==="/treks/annapurna-base-camp") {
    assert.match(html,/data-photo-credit="\/images\/editorial\/annapurna-snow.webp"/);
    assert.match(html,/This historical photograph shows the trail following snowfall, not its current conditions/);
  }
  if (route.startsWith("/treks/")) {
    assert.ok(html.includes(`data-trek-photo="${route.split("/").pop()}"`),"Route photograph corresponds to slug");
    assert.match(html, /role="region" aria-label="Route guide"/, "Route content uses a named landmark");
    assert.ok(html.includes(`href="/photo-credits#treks-${route.split("/").pop()}"`),"Per-photo source and license linked");
    assert.equal((html.match(/<details data-route-faq="true">/g)||[]).length,3,"Three route-specific FAQs");
    assert.ok(html.includes('id="quote"') && html.includes('href="#quote"') && html.includes('id="questions"') && html.includes('href="#questions"'),"Quote and FAQ jump links");
  }
  checkRobots(html, route);
  if (route === "/guides/nepal-trekking-seasons-permits") {
    for (const term of ["Four seasons. Different trade-offs.", "One country, different permissions.", "Khumbu Trek-Card", "Restricted-area authorization", "30 December 2026", "BreadcrumbList", "https://dhm.gov.np/", "https://immigration.gov.np/trekking-permit", "https://epermit.ntnc.org.np/support"]) assert.ok(html.includes(term), `Season guide contains ${term}`);
    for (const slug of ["poon-hill","annapurna-base-camp","langtang-valley","everest-base-camp","manaslu-circuit"]) { assert.ok(html.includes(`id="${slug}"`)); assert.ok(html.includes(`href="/treks/${slug}"`)); }
  }
  if (route === "/guides/nepal-trekking-seasons-permits") {
    for (const term of ["id=\"insurance\"", "Do I need travel insurance for trekking in Nepal?", "Treatment and rescue", "Authorization and costs", "Disruption and alternatives", "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/travel-insurance.html", "2 January 2027"]) assert.ok(html.includes(term), "Insurance checklist: " + term);
  }
  if (route.startsWith("/treks/")) assert.ok(html.includes(`href="/guides/nepal-trekking-seasons-permits#${route.split("/").pop()}"`), "Route links to its permit checks");
  if (route.startsWith("/treks/") || ["/faqs","/guides/nepal","/experiences/trekking"].includes(route)) assert.ok(html.includes('href="/guides/nepal-trekking-seasons-permits#insurance"'),"Link to insurance checklist: "+route);
  if (["/guides/nepal","/experiences/trekking","/guides/trekking-packing-checklist"].includes(route)) assert.match(html,/href="\/guides\/nepal-trekking-seasons-permits"/,"Season guide linked from relevant planning pages");
  if (route === "/guides/nepal-trekking-arrival") {
    for (const term of ["From landing to trailhead.", "Four steps around the trek.", "Five trails, different ways in.", "Ramechhap", "Before you confirm a quote.", "30 December 2026", "BreadcrumbList", "https://immigration.gov.np/visa-information", "https://taraair.com/"]) assert.ok(html.includes(term), `Arrival guide contains ${term}`);
    for (const slug of ["poon-hill","annapurna-base-camp","langtang-valley","everest-base-camp","manaslu-circuit"]) {
      assert.ok(html.includes(`id="${slug}"`));
      assert.ok(html.includes(`href="/treks/${slug}"`));
      assert.ok(html.includes(`href="/guides/nepal-trekking-seasons-permits#${slug}"`));
    }
  }
  if (route.startsWith("/treks/")) assert.ok(html.includes(`href="/guides/nepal-trekking-arrival#${route.split("/").pop()}"`), "Route links to its access checks");
  if (["/guides/nepal","/experiences/trekking","/guides/nepal-trekking-seasons-permits"].includes(route)) assert.match(html,/href="\/guides\/nepal-trekking-arrival"/,"Arrival guide linked from relevant planning pages");
  if (route === "/guides/trek-quote-worksheet") {
    for (const value of ["Make your trek plan tangible.", "Print or save as PDF", "Overnight place / elevation (m)", "Changes and emergencies", "there are no accounts or saved entries", "A blank or a tick is not a guarantee of service"]) assert.ok(html.includes(value), "Worksheet contains " + value);
    assert.equal((html.match(/<h3>Stage /g)||[]).length,6,"Six blank stage sheets");
    assert.equal((html.match(/<input(?:\s|>)/g)||[]).length,10,"Only anonymous browser-local quote amount fields");
    assert.ok(!/<form(?:\s|>)/.test(html),"Quote calculator has no submission form");
    for(const value of ["compare-costs","Known subtotal per person","Changing currency clears the values","Nothing is saved or sent"]) assert.ok(html.includes(value),"Cost comparison contains "+value);
    checkRobots(html, route);
  }
  if (route === "/guides/trekking-packing-checklist") {
    for (const text of ["Nepal trekking packing checklist.", "Pack the essentials.", "Insurance with the correct activity", "What changes with the season?", "Print checklist", "Download checklist (.txt)", "Interactive checks and downloads need JavaScript", "BreadcrumbList"]) assert.ok(html.includes(text), `Packing page HTML contains ${text}`);
    assert.equal((html.match(/type="checkbox"/g)||[]).length,19,"All packing items are in initial HTML");
  }
  if (route.startsWith("/guides/") || route.startsWith("/stories/")) assert.match(html, /Original editorial preview/, "Article is labeled as preview");
  if (route.startsWith("/experiences/") && !["/experiences/trekking","/experiences/culture","/experiences/wildlife","/experiences/slow-travel"].includes(route)) assert.match(html, /An itinerary idea/, "Itinerary is in initial HTML");
}
for (const route of ["/treks/not-a-real-trek","/experiences/not-a-real-journey", "/destinations/nepal/not-a-real-place", "/guides/not-a-real-article", "/stories/not-a-real-article", "/travel-abroad/not-a-real-style"]) {
  assert.equal((await fetch(origin + route)).status, 404, `${route} returns 404`);
}
const sharedShortlist = await fetch(origin + "/experiences/trekking?shortlist=poon-hill%2Clangtang-valley");
assert.equal(sharedShortlist.status, 200, "Shared comparison URL loads");
const sharedHtml = await sharedShortlist.text();
assert.ok(sharedHtml.includes(`rel="canonical" href="${canonicalOrigin}/experiences/trekking"`), "Shared comparison canonicalizes to the unfiltered collection");
checkRobots(sharedHtml, "/experiences/trekking");
assert.match(sharedHtml,/id="trek-shortlist"/,"Shared comparison hash target is server-rendered");
const prefill = await (await fetch(origin + "/plan-your-trip?experience=Langtang%20Valley")).text();
assert.match(prefill, /value="Langtang Valley"/, "Route enquiry prefill matches selection");
for (const [slug, name] of [["poon-hill","Ghorepani & Poon Hill"],["annapurna-base-camp","Annapurna Base Camp"],["langtang-valley","Langtang Valley"],["everest-base-camp","Everest Base Camp"],["manaslu-circuit","Manaslu Circuit"]]) {
  const form = await (await fetch(origin + "/plan-your-trip?experience=" + encodeURIComponent(name))).text();
  assert.match(form, /aria-label="Route planning context"/, "Known route has server-rendered planning context");
  for (const href of [`/treks/${slug}`, `/guides/nepal-trekking-arrival#${slug}`, `/guides/nepal-trekking-seasons-permits#${slug}`]) assert.ok(form.includes(`href="${href}"`), "Route planning context links to matching reference");
}
assert.match(prefill, /name="trekExperience"/);
assert.match(prefill, /name="tripStyle"/);
assert.match(prefill, /not establish fitness or confirm a group departure/);
const genericPlan = await (await fetch(origin + "/plan-your-trip?experience=Custom%20idea")).text();
assert.ok(!genericPlan.includes('aria-label="Route planning context"') && genericPlan.includes('value="Custom idea"'), "Generic ideas remain editable without false route context");
const sitemap = await fetch(origin + "/sitemap.xml");
assert.equal(sitemap.status, 200);
const locs = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.deepEqual(new Set(locs), new Set([...indexPaths].map(path=>new URL(path,canonicalOrigin).href)), "Sitemap matches reviewed editorial paths only");
for (const route of ["/experiences/trekking","/experiences/culture","/experiences/wildlife","/experiences/slow-travel","/experiences/everest-region-trek","/destinations/nepal/everest-region","/guides/nepal","/travel-abroad/beach-and-island","/tailor-made","/privacy"]) {
  assert.ok(routes.includes(route), `${route} is reachable from internal navigation`);
}
const id = crypto.randomUUID();
const inquiry = { id, name: "Local test traveler", email: "test@example.invalid", message: "Sample inquiry to verify local saving.", travelers: "2" };
async function post(data, requestOrigin = origin) {
  return fetch(origin + "/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json", Origin: requestOrigin }, body: JSON.stringify(data) });
}
if (hosted) {
  assert.equal((await post(inquiry)).status, 503, "Hosted enquiry submission is disabled");
  const form = await (await fetch(origin + "/plan-your-trip")).text();
  assert.ok(form.includes("Enquiries not enabled") && form.includes("fieldset disabled"), "Hosted form controls disabled");
  const hero = await fetch(origin + "/_next/image?url=%2Fimages%2Feditorial%2Feverest-trekkers-hero.webp&w=1080&q=75");
  assert.equal(hero.status, 200, "Optimized hero image loads");
  assert.ok(hero.headers.get("content-type")?.startsWith("image/"), "Optimized image is an image");
  console.log(`Passed: ${routes.length} hosted pages, canonicals, indexing policy, linked routes, 404s, image optimization and disabled enquiries.`);
  process.exit(0);
}
assert.equal((await post({ ...inquiry, email: "invalid" })).status, 400, "Invalid email rejected");
assert.equal((await post({ ...inquiry, travelers: "0" })).status, 400, "Invalid traveler count rejected");
assert.equal((await post(inquiry, "https://example.invalid")).status, 403, "Foreign origin rejected");
assert.equal((await post({ ...inquiry, website: "spam" })).status, 400, "Honeypot rejected");
assert.equal((await post({...inquiry, trekExperience: "invented choice"})).status, 400, "Unknown experience preference rejected");
assert.equal((await post({...inquiry, tripStyle: ["Flexible or undecided"]})).status, 400, "Non-string style rejected");
assert.equal((await post({...inquiry, id: "-".repeat(36)})).status, 400, "Malformed ID rejected");
assert.equal((await post({...inquiry, phone: "1".repeat(41)})).status, 400, "Phone length enforced server-side");
assert.equal((await post({...inquiry, dates: ["spring"]})).status, 400, "Non-string fields rejected");
assert.equal((await post(inquiry)).status, 201, "Valid inquiry saved");
const concurrentId = crypto.randomUUID();
const concurrent = {...inquiry, id: concurrentId, message: "Concurrent identical test submission."};
const identical = await Promise.all(Array.from({length: 8}, () => post(concurrent)));
assert.ok(identical.every(response => response.status === 201), "Concurrent identical retries return the same receipt");
for (const response of identical) assert.equal((await response.json()).id, concurrentId);
const concurrentFile = `.local/inquiries/${concurrentId}.json`;
assert.equal(JSON.parse(await readFile(concurrentFile, "utf8")).message, concurrent.message);
assert.equal((await stat(concurrentFile)).mode & 0o777, 0o600, "Local record has owner-only permissions");
const collisionId = crypto.randomUUID();
const collision = await Promise.all(["Version A", "Version B"].map(message => post({...inquiry,id:collisionId,message})));
assert.deepEqual(collision.map(response => response.status).sort(), [201,409], "Different versions cannot overwrite each other");
const conflict = await collision.find(response => response.status === 409).json();
assert.equal(conflict.code, "previous_version_saved");
const winner = JSON.parse(await readFile(`.local/inquiries/${collisionId}.json`, "utf8"));
assert.equal(winner.message, collision[0].status === 201 ? "Version A" : "Version B");
const blockedId = crypto.randomUUID();
const blockedFile = `.local/inquiries/${blockedId}.json`;
await mkdir(blockedFile);
try {
  const failure = await post({...inquiry,id:blockedId});
  assert.equal(failure.status,500,"Unreadable target does not claim a successful save");
  assert.match((await failure.json()).error,/could not confirm/);
} finally { await rmdir(blockedFile); }
assert.ok(!(await readdir(".local/inquiries")).some(name => name.endsWith(".pending")), "No temporary files left after completed requests");
const trekInquiry = {...inquiry, id: crypto.randomUUID(), experience: "Langtang Valley", trekExperience: "First multi-day trek", tripStyle: "Traveling with my own group"};
assert.equal((await post(trekInquiry)).status, 201, "Valid optional planning preferences saved");
const trekSaved = JSON.parse(await readFile(`.local/inquiries/${trekInquiry.id}.json`, "utf8"));
assert.equal(trekSaved.trekExperience, trekInquiry.trekExperience);
assert.equal(trekSaved.tripStyle, trekInquiry.tripStyle);
assert.equal((await post(trekInquiry)).status, 201, "Identical preference retry accepted");
assert.equal((await post({...trekInquiry, tripStyle: "Flexible or undecided"})).status, 409, "Changed preference retry rejected");
const saved = JSON.parse(await readFile(`.local/inquiries/${id}.json`, "utf8"));
assert.equal(saved.message, inquiry.message, "Record is on disk before confirmation");
assert.equal((await post(inquiry)).status, 201, "Retry uses same record");
assert.equal((await post({ ...inquiry, message: "Changed" })).status, 409, "Changed retry rejected");
console.log(`Passed: ${routes.length} HTML pages, linked routes, detail 404s, and inquiry validation/storage/retries. Sample test record: .local/inquiries/${id}.json`);


