// Original editorial planning concepts. The day parts below are orientation,
// not a confirmed timetable, route permission, operator service, or availability.
export type DayTrip = {
  slug:string; city:"Kathmandu"|"Pokhara"; title:string; shortTitle:string;
  time:"Half-day idea"|"Full-day idea"|"Half or full day"; effort:string; theme:string;
  intro:string; highlights:string[]; outline:{title:string;body:string}[];
  access:string; parkEntry?: typeof shivapuriEntry; cautions:string[]; sources:{label:string;href:string}[];
};
const park={label:"Department of National Parks and Wildlife Conservation · Shivapuri Nagarjun",href:"https://dnpwc.gov.np/content/47/shivpuri-nagarjuna-national-park/"};
const parkAccess={label:"National parks permits and entry information",href:"https://onlineticketing.dnpwc.gov.np/faq"};
const parkContact={label:"Official park visitor contact",href:"https://snnp.gov.np/pages/contact/"};
const parkFees={label:"Shivapuri Nagarjun National Park · official fees and guide rule",href:"https://snnp.gov.np/pages/fees/"};
const shivapuriEntry={
  rule:"A nature guide is mandatory for SAARC and other international visitors.",
  rates:[{visitor:"Nepali citizens",fee:"NPR 100"},{visitor:"SAARC visitors",fee:"NPR 600"},{visitor:"Other international visitors",fee:"NPR 1,000"}],
  feeSource:parkFees,contact:parkContact,
  phones:[{label:"+977 1 4370355",href:"tel:+97714370355"},{label:"+977 1 4370430",href:"tel:+97714370430"}],
  reviewed:"1 January 2027",
};
const parkPlan={label:"Official park management plan 2024–2029 (visitor conduct and public trails, pp. 243–244)",href:"https://dnpwc.gov.np/media/publication/Shivapuri_Nagarjun_NP__BZ_Management_plan_2024-2029.pdf#page=243"};
const ktmHiking={label:"Nepal Tourism Board · Kathmandu valley hiking",href:"https://ntb.gov.np/en/hiking"};
const pokharaHiking={label:"Nepal Tourism Board · hiking in Pokhara",href:"https://ntb.gov.np/en/hiking-in-pokhara"};
export const dayTrips: DayTrip[] = [
  {slug:"jamacho",city:"Kathmandu",title:"Nagarjun Forest & Jamacho hike",shortTitle:"Nagarjun & Jamacho",time:"Half or full day",effort:"Moderate hill walk",theme:"Forest & viewpoint",
  intro:"Trade the city streets for a forested hillside and the peaceful setting of Jamacho in Shivapuri Nagarjun National Park. A compact mountain day for travelers with limited time, with a real uphill walk rather than a flat park stroll.",
  highlights:["Forest canopy and birdsong","Jamacho’s Buddhist landmark","A different perspective on the valley when visibility allows"],
  outline:[{title:"Start with a public park entry check",body:"Arrange the city transfer and verify the currently authorized entrance, park opening and same-day permit and identification before setting off; arrange a nature guide in advance if required by the park."},{title:"Walk through Nagarjun forest",body:"Follow only the authorized public visitor trail with suitable local guidance. Allow time for uphill walking, rest and changing weather rather than a fixed pace."},{title:"Pause, then return to Kathmandu",body:"If the approved route and conditions permit, enjoy the Jamacho area, then return by the authorized route with time to exit before closure."}],
  access:"This is a protected national park with controlled visitor access, not a public military facility. Entry is subject to park staff instructions, permits, identification and photography restrictions. The park requires a nature guide for SAARC and other international visitors. Confirm current entry and guide arrangements directly with the park before visiting.",parkEntry:shivapuriEntry,
  cautions:["Carry valid identification and your park entry ticket; follow visitor rules and any restricted-area signs.","Stay on permitted visitor trails, avoid approaching restricted facilities, and follow photography restrictions.","Wear gripping footwear, carry water and check weather; no wildlife or mountain-view guarantee."],
  sources:[parkFees,parkContact,park,parkPlan,parkAccess,ktmHiking]},
  {slug:"sundarijal",city:"Kathmandu",title:"Sundarijal forest & waterfall walk",shortTitle:"Sundarijal",time:"Half or full day",effort:"Moderate, uneven paths",theme:"Forest & water",
  intro:"A refreshing change from the city, where shaded woodland and watercourses mark the Shivapuri foothills. Choose a manageable public visitor route that fits the time you have.",
  highlights:["Woodland and seasonal streams","A waterfall landscape","A flexible return before the evening"],
  outline:[{title:"Approach the park",body:"Confirm a lawful public entrance, guide arrangements, weather and permits before leaving Kathmandu."},{title:"Explore the forest edge",body:"Choose the authorized visitor walk based on trail and water conditions. Stay away from slippery edges and protected water infrastructure."},{title:"Return with a buffer",body:"Leave enough daylight to retrace the authorized route and return to your city accommodation."}],
  access:"Shivapuri Nagarjun is a protected park; confirm permits, valid photo ID, public entry point and current trail status with park officials. The park requires a nature guide for SAARC and other international visitors.",parkEntry:shivapuriEntry,
  cautions:["Do not enter fenced, restricted or water-supply areas.","Avoid bathing or crossing swollen watercourses; conditions change during heavy rain.","Use sturdy footwear and carry layers, water and a litter bag."],sources:[parkFees,parkContact,park,parkAccess,ktmHiking]},
  {slug:"nagarkot",city:"Kathmandu",title:"Nagarkot to Changu Narayan",shortTitle:"Nagarkot ridge walk",time:"Full-day idea",effort:"Moderate ridge walk",theme:"Hills & heritage",
  intro:"Begin among Kathmandu Valley's eastern hills, where morning light can reveal Himalayan silhouettes, and explore the ridge country toward the historic Changu Narayan area. One day can combine walking, local settlements and heritage.",
  highlights:["Morning hill views, weather permitting","Terraced countryside and ridge walking","Changu Narayan’s heritage setting"],
  outline:[{title:"Leave the city for Nagarkot",body:"Discuss an early start if views matter, and allow plenty of time for the road transfer."},{title:"Explore the ridge",body:"Agree a suitable walk toward Changu Narayan with a local guide. Confirm trail state and safe road crossings rather than assuming every section is open."},{title:"Visit the heritage area",body:"If time and current access permit, finish with an architectural and cultural stop. Arrange your return transport in advance."}],
  access:"The Nepal Tourism Board identifies the Nagarkot–Changu Narayan ridge as a walking option. Verify the exact route, length, pickup location and temple entry fees and rules.",
  cautions:["Cloud and haze can obscure the mountains; sunrise is never guaranteed.","Wear footwear appropriate to mixed surfaces and ask about any traffic sections.","Respect temple restrictions, photography requests and local homes."],sources:[{label:"NTB · Nagarkot sunrise and sunset",href:"https://ntb.gov.np/en/nagarkot-sunrise-and-sunset"},{label:"NTB · hill stations and Nagarkot–Changu Narayan ridge walk",href:"https://trade.ntb.gov.np/tourist-destination/hill-stations/"},ktmHiking]},
  {slug:"sarangkot",city:"Pokhara",title:"Sarangkot sunrise & hillside walk",shortTitle:"Sarangkot",time:"Half-day idea",effort:"Flexible uphill or viewpoint visit",theme:"Sunrise & views",
  intro:"Catch the changing light above Pokhara, then make room for a short hillside walk if the weather and your group allow. Sarangkot is a classic choice when you have only one free morning.",
  highlights:["Views toward the Annapurna range","Phewa Lake and valley perspectives","Optional walking, not a full trek"],
  outline:[{title:"Choose your start",body:"Arrange a pre-agreed transport and sightseeing plan; an early start may suit visitors hoping for morning light."},{title:"Enjoy the viewpoint",body:"Views depend on visibility. Ask about steps, walking surfaces and a nearby public trail that suits the group."},{title:"Return to Lakeside",body:"Keep the rest of the day free, or choose a relaxed lakeside break after returning."}],
  access:"NTB identifies Sarangkot as a near-Pokhara viewpoint and hiking destination. Confirm actual transport, viewpoint access, any ticket or trail fee and the return arrangements.",
  cautions:["Visibility and sunrise are weather-dependent.","Do not assume adventurous activities are included or operating.","Layer up for early mornings and choose an accessible transfer if walking is unsuitable."],sources:[{label:"NTB · Sarangkot",href:"https://ntb.gov.np/en/sarangkot"},pokharaHiking]},
  {slug:"peace-pagoda",city:"Pokhara",title:"World Peace Pagoda & Phewa Lake",shortTitle:"Peace Pagoda",time:"Half-day idea",effort:"Flexible hill visit; steps",theme:"Lake & culture",
  intro:"Take a slower half-day around the southern side of Phewa Lake and the white Shanti Stupa. The hilltop brings the lake, town and mountains into one broad view when the skies cooperate.",
  highlights:["Peace Pagoda on the southern lakeside hill","Lake and mountain outlook","A peaceful cultural visit"],
  outline:[{title:"Choose a public approach",body:"Discuss a road transfer or another approved public access option with your operator, factoring in your mobility and weather."},{title:"Visit the pagoda",body:"Allow time for steps and a respectful walk around the public areas. Take breaks rather than rushing."},{title:"Pause beside the lake",body:"Return to Lakeside for an unhurried finish. A boat ride, if separately arranged, depends on weather, permissions and safety requirements."}],
  access:"The Nepal Tourism Board places the World Peace Pagoda on a hill south of Phewa Lake. Confirm visiting hours, exact access, local transport and any steps or site restrictions.",
  cautions:["Respect religious practices, quiet areas and photography rules.","Do not assume a lake crossing or a particular transport mode is part of the plan.","Check site access and weather before leaving town."],sources:[{label:"NTB · World Peace Pagoda",href:"https://ntb.gov.np/en/world-peace-pagoda"},{label:"NTB · Pokhara",href:"https://trade.ntb.gov.np/tourist-destination/pokhara/"}]},
  {slug:"australian-camp",city:"Pokhara",title:"Australian Camp foothills hike",shortTitle:"Australian Camp",time:"Full-day idea",effort:"Moderate uphill walking",theme:"Village & Annapurna views",
  intro:"Explore the Annapurna foothills without committing to an overnight trek. Australian Camp is among NTB's short-hike destinations around Pokhara; choose a day route that respects your group’s pace and the return journey.",
  highlights:["Foothill walking and village landscapes","Annapurna panoramas if weather allows","A taste of Nepal’s trekking country in one day"],
  outline:[{title:"Travel to the agreed trailhead",body:"Confirm road conditions, the authorized walking start and exact turnaround or pickup point with a local operator."},{title:"Walk toward the viewpoint",body:"Take the uphill sections steadily and enjoy the surrounding communities and forest setting. Agree the route, effort and time allowance before leaving."},{title:"Return the same day",body:"Plan a safe descent and vehicle transfer, leaving enough time for daylight and weather changes."}],
  access:"NTB lists Australian Camp among short hikes near Pokhara. Verify the exact trailhead, any protected-area entry or guide requirements, road conditions and return journey before setting off.",
  cautions:["Allow for hills, steps and wet or uneven ground.","Check the current trail and transport conditions; do not shorten a safe route to fit a clock.","Carry water, a light shell and sun protection."],sources:[pokharaHiking,{label:"NTB · park and protected-area entry information",href:"https://ntb.gov.np/en/plan-your-trip/before-you-come/park-entry-fees"}]},
];
