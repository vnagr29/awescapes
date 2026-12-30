import { trekSources } from "./trek-routes";

export type TrekEditorial = {
  intro: string;
  subtitle: string;
  bestFor: string;
  access: string;
  landmarkNote: string;
  stages: { title: string; detail: string }[];
  tradeoffs: {title:string; detail:string}[];
  checklist: string[];
  permits: string;
  sources: { title: string; href: string }[];
};
const safety = {title:"Nepal Tourism Board · mountain safety",href:"https://ntb.gov.np/en/plan-your-trip/before-you-come/safety-in-the-mountains"};
const season = {title:"Nepal Tourism Board · climate",href:"https://ntb.gov.np/en/plan-your-trip/about-nepal/climate"};
const overview = {title:"Nepal Tourism Board · trekking route overview",href:trekSources.destinations};

export const trekEditorials: Record<string,TrekEditorial> = {
  "poon-hill": {
    subtitle:"A little more time outside, a lot more mountain.",
    intro:"A shorter introduction to the Annapurna foothills, with village stays, forest trails and a sunrise viewpoint above Ghorepani. It is a good route to explore if you want to try trekking without committing to a long high-altitude expedition. There is still real uphill work, and the weather gets the final say.",
    bestFor:"First-time trekkers who enjoy walking and want a shorter mountain experience.",
    access:"Pokhara is the usual regional gateway; confirm the road start and finish with the operator.",
    landmarkNote:"Poon Hill is a viewpoint at 3,210 m, not a proposed overnight altitude. Side trips may differ.",
    stages:[
      {title:"Start from the foothills",detail:"Agree on the trailhead and transfers from Pokhara, then take time to settle into the walking pace."},
      {title:"Village and forest country",detail:"Consider a gradual climb toward Ghorepani through inhabited hills and forest. Leave space for rest breaks rather than chasing a daily target."},
      {title:"Poon Hill viewpoint",detail:"If weather and group condition allow, visit the viewpoint. It looks toward the Annapurna and Dhaulagiri mountains."},
      {title:"Walk back to lower elevations",detail:"Choose a return route with the operator, leaving enough time for the drive to Pokhara."},
    ],
    tradeoffs:[{title:"Shorter does not mean easy",detail:"Stair sections and downhill walking can be tiring; try consecutive hill walks before travel."},{title:"A sunrise is not a guarantee",detail:"Spring and autumn are useful starting seasons, but clouds and weather can hide the views."}],
    checklist:["Walking shoes tested on steps", "Rain shell and warm layer for early mornings", "A headlamp, water plan and sun protection"],
    permits:"Ask the operator to confirm Annapurna Conservation Area entry and the exact applicable guide/TIMS rules for your selected trail.",
    sources:[overview,{title:"Nepal Tourism Board · Annapurna region",href:trekSources.annapurna},season,safety],
  },
  "annapurna-base-camp": {
    subtitle:"Walk into the mountains, not just towards them.",
    intro:"Annapurna Base Camp is a journey deep into the mountain amphitheatre. The scenery shifts from settled hills to the sanctuary, surrounded by some of the highest peaks on Earth. It suits travelers who want a more sustained trek than Poon Hill and have enough time for a gradual approach.",
    bestFor:"Regular walkers looking for a demanding multi-day trek with substantial elevation gain.",
    access:"Start planning from Pokhara; trailheads and return transfers are route-dependent.",
    landmarkNote:"Annapurna Base Camp is approximately 4,130 m. Maximum altitude and sleeping elevations must be confirmed for the final itinerary.",
    stages:[
      {title:"Approach from the inhabited valleys",detail:"Choose a start point that leaves enough time for the ascent rather than cutting the route to fit a calendar."},
      {title:"Climb toward the sanctuary",detail:"Expect a transition from lower hillside trails to a more exposed mountain setting. Build a daily walking and overnight-altitude plan with a qualified operator."},
      {title:"Machhapuchhre Base Camp and Annapurna Base Camp",detail:"These landmarks are part of the sanctuary approach. Reaching them depends on weather, trail conditions and how the group is acclimatizing."},
      {title:"Descend and return to Pokhara",detail:"Plan a controlled descent and road transfer; leave contingency for trail or transport disruption."},
    ],
    tradeoffs:[{title:"A more involved mountain goal",detail:"The base camp is well above 4,000 m, so fitness alone is not enough. Route pacing and acclimatization are essential."},{title:"Weather can change the plan",detail:"Check the trail status and seasonal snow, rain or avalanche exposure with a qualified local operator before departure."}],
    checklist:["Layering system and waterproof outer clothing", "Well-tested trekking footwear and poles if appropriate", "Insurance covering the planned altitude and emergency evacuation"],
    permits:"Confirm conservation-area entry and the NTB-listed Poon Hill–ABC guide/TIMS requirements for the exact route.",
    sources:[overview,{title:"Nepal Tourism Board · Annapurna region",href:trekSources.annapurna},season,safety],
  },
  "langtang-valley": {
    subtitle:"The quieter rhythm of a Himalayan valley.",
    intro:"From road access north of Kathmandu, the route follows a valley from forested lower slopes into open alpine country near Kyanjin. Tamang village life and the presence of glaciers make the journey as much about the landscape and its people as the destination.",
    bestFor:"Multi-day walkers interested in culture, valley landscapes and a road-based approach.",
    access:"Road access through Dhunche or Syabrubesi; verify current road and trail conditions.",
    landmarkNote:"The NTB route booklet gives Kyanjin at about 3,800 m. Higher optional ridge walks add altitude and effort; they are not included by default.",
    stages:[
      {title:"Road to the trail",detail:"Allow a full travel buffer from Kathmandu and confirm a suitable start point near the lower valley."},
      {title:"The lower valley",detail:"Explore the forested approach toward places such as Bamboo and Lama Hotel, with route stages chosen for the group."},
      {title:"Langtang village and Kyanjin",detail:"Continue into the upper valley, with gradual ascent and time to experience local communities respectfully."},
      {title:"Explore or descend",detail:"Discuss whether an optional higher walk is suitable before considering it. Return to lower ground and allow extra time for road travel."},
    ],
    tradeoffs:[{title:"Less reliance on mountain flights",detail:"The main valley is reachable by road, but the condition of the road can still affect arrival and departure."},{title:"Side trips change the trek",detail:"An upper ridge excursion can transform the effort and altitude; do not add it simply because you have a free afternoon."}],
    checklist:["Layers for changing forest and alpine temperatures", "Non-slip footwear and a rainproof pack cover", "Road contingency, park entry and emergency arrangements"],
    permits:"NTB lists Langtang among routes requiring a licensed guide and TIMS. Confirm national park entry and the current requirements with a registered operator.",
    sources:[{title:"Nepal Tourism Board · Langtang region",href:"https://trade.ntb.gov.np/tourist-destination/langtang-region/"},{title:"NTB · Natural Treasures of Nepal, route table (p. 29)",href:"https://trade.ntb.gov.np/wp-content/uploads/2023/04/natural-treasures-of-nepal-insides.pdf#page=29"},{title:"Nepal Tourism Board · Langtang National Park",href:trekSources.langtang},safety],
  },
  "everest-base-camp": {
    subtitle:"The iconic trail, taken at the mountain’s pace.",
    intro:"A long approach through the Khumbu to the foot of Everest. It combines Sherpa communities, monasteries and glacier landscapes with genuine high-altitude endurance. Set aside time for acclimatization and transport uncertainty. The summit is not part of a base-camp trek.",
    bestFor:"Experienced multi-day walkers willing to train and give serious high-altitude preparation the time it needs.",
    access:"Lukla is a common gateway; allow for changing flight origins, delays and alternate access plans.",
    landmarkNote:"NTB's mountain safety page describes the base camp clinic at approx. 5,350 m; optional Kala Patthar is higher. Confirm exact maximum elevation and sleeping altitudes for your route.",
    stages:[
      {title:"Lukla and the Dudh Koshi valley",detail:"Begin on the lower Khumbu approach. Verify access, weather and baggage requirements before booking flights."},
      {title:"Namche Bazaar",detail:"Build in acclimatization time. Explore the region at an assessed pace rather than rushing upward."},
      {title:"Tengboche and upper Khumbu",detail:"Continue through the monastery area and toward settlements around Dingboche or Pheriche; include further acclimatization as needed."},
      {title:"Glacier country and base camp",detail:"Lobuche and Gorak Shep are landmarks near the final approach. Glacier terrain and altitude mean reaching base camp is conditional, not promised."},
      {title:"Descend with a buffer",detail:"Return safely with the operator and preserve contingency before onward flights. Treat altitude symptoms as a reason to stop, not a deadline problem."},
    ],
    tradeoffs:[{title:"An ambitious trek, not a climb",detail:"Everest Base Camp does not mean climbing Everest. The prolonged altitude exposure still makes this a demanding undertaking."},{title:"Protect the return journey",detail:"Travel disruptions around mountain access can affect plans. Avoid tight international flight connections."}],
    checklist:["Adequate warm layers and suitable sleeping equipment", "Medical and fitness preparation with professional advice", "Insurance confirmed for the full altitude and evacuation plan"],
    permits:"Confirm Sagarmatha National Park entry, applicable local permits, and the current guide/TIMS arrangements. NTB lists Everest Base Camp under the revised requirements; verify directly for the exact route.",
    sources:[{title:"Nepal Tourism Board · Everest Base Camp route",href:"https://ntb.gov.np/everest-base-camp"},{title:"Nepal Tourism Board · Sagarmatha National Park",href:"https://ntb.gov.np/en/sagarmatha-national-park"},safety,season],
  },
  "manaslu-circuit": {
    subtitle:"A remote circuit for people ready to go deeper.",
    intro:"The Manaslu Circuit is a more remote Himalayan journey with a high mountain pass and a changing mix of valley and alpine landscapes. It makes sense for travelers who value a longer route and are prepared for the logistical and permit requirements that come with restricted areas.",
    bestFor:"Experienced trekkers comfortable with sustained multi-day effort, remote conditions and route changes.",
    access:"Access routes vary through the Gorkha region; verify the current road start and exit with the operator.",
    landmarkNote:"NTB lists Larkya La at approximately 5,160 m. The pass crossing is conditional on conditions, acclimatization and operator safety assessment.",
    stages:[
      {title:"Access the lower valley",detail:"Confirm the road approach, restricted-area entry route and qualified guide arrangements."},
      {title:"Travel through the valley settlements",detail:"Make time for steady progress and local culture as the valley becomes more remote."},
      {title:"Approach the high pass",detail:"Review the acclimatization schedule, forecast, equipment and alternative plans before heading to the highest section."},
      {title:"Larkya La and the exit valley",detail:"The pass is the major high-altitude landmark. Crossing is never guaranteed; descent or an alternate plan may be necessary."},
    ],
    tradeoffs:[{title:"Remote means more logistics",detail:"Confirm accommodation, communications, emergency evacuation and every transfer; do not assume services are available in all seasons."},{title:"Restricted-area rules matter",detail:"Special permit arrangements must be handled through a registered agency. Solo-travel interest does not establish that solo trekking is permitted."}],
    checklist:["Reliable layered clothing and equipment reviewed for the pass", "Confirmed guide, logistics and restricted-area paperwork", "Suitable insurance and an emergency communication plan"],
    permits:"Manaslu is a restricted trekking area. Check the Department of Immigration's current permit/agency process and covered wards, plus conservation-area entry and guide/TIMS rules.",
    sources:[overview,{title:"Nepal Tourism Board · Manaslu Conservation Area",href:"https://ntb.gov.np/manaslu-conservation-area"},{title:"Nepal Department of Immigration · trekking route and permit fees",href:"https://immigration.gov.np/trekking-route-and-permit-fee"},{title:"Nepal Department of Immigration · trekking permit process",href:"https://immigration.gov.np/trekking-permit"},safety],
  },
};
