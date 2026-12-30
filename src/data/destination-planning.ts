// Geographic background and practical planning prompts, not operating inventory.
// Source references reviewed 2026-12-31; recheck arrangements for each actual visit.
type PlanningLink = { href: string; label: string };
type DestinationPlanning = {
  role: string;
  bestFor: string;
  overview: { title: string; body: string }[];
  access: string;
  timing: string;
  questions: { question: string; answer: string }[];
  next: PlanningLink[];
  related: string[];
  sources: PlanningLink[];
};
const arrival = "/guides/nepal-trekking-arrival";
const permits = "/guides/nepal-trekking-seasons-permits";
const compare = "/experiences/trekking#compare-treks";
const pack = "/guides/trekking-packing-checklist";
const responsible = "/responsible-travel";

export const destinationPlanning: Record<string, DestinationPlanning> = {
  "kathmandu-valley": {
    role: "Arrival, preparation & heritage",
    bestFor: "A flexible start or finish around a trek.",
    overview: [
      { title: "Boudhanath", body: "Make time for the stupa and its surrounding Buddhist community. Follow local guidance on respectful conduct and photography." },
      { title: "Patan & Bhaktapur", body: "Explore the historic squares, brick lanes, woodcarving and metalwork traditions of the valley's old cities. Pick a heritage area rather than rushing between them all." },
      { title: "Before the mountains", body: "Use your city time to meet the confirmed trek team, check equipment, documents and onward transport, and rest after international travel." },
    ],
    access: "Kathmandu is a common international arrival point. For Khumbu, verify the actual Lukla departure airport and any ground transfer; for Annapurna, plan the separate onward journey to Pokhara. Allow time for entry formalities and preparation.",
    timing: "Keep your first and last city days flexible around mountain access and return travel. Check local opening times, festivals, site entry rules and road conditions for your dates.",
    questions: [
      { question: "Should I go straight to the trail after landing?", answer: "Avoid a tight connection. Allow time for arrival formalities, baggage, rest, equipment and the operator's route briefing. Plan the actual departure airport or trailhead with your confirmed provider." },
      { question: "Can I see the valley at the end of my trek?", answer: "Yes, as a planning idea. Cultural time can also serve as a buffer before an international departure. Do not make the return buffer dependent on completing every sightseeing stop." },
    ],
    next: [{ href: arrival, label: "Nepal arrival and onward travel" }, { href: compare, label: "Choose your trek by time and effort" }, { href: pack, label: "Check your trekking equipment" }],
    related: ["everest-region", "pokhara"],
    sources: [{ href: "https://ntb.gov.np/en/kathmandu-valley", label: "NTB: Kathmandu Valley" }, { href: "https://ntb.gov.np/en/heritage-walk", label: "NTB: heritage walks" }],
  },
  pokhara: {
    role: "Annapurna gateway & recovery",
    bestFor: "A lakeside base before or after walking days.",
    overview: [
      { title: "Phewa Lake", body: "A low-key change of pace from mountain days, with lakeside walks and views of Machhapuchhre when conditions are clear." },
      { title: "Gateway to Annapurna", body: "Pokhara is a common departure point for the region. A city stay is not the same as the start of the walking itinerary: verify the road transfer to the actual trailhead." },
      { title: "A flexible rest day", body: "Leave space for rest, meals and a gentle outing after the trail instead of booking every available hour. Optional activities require separate suitability and operator checks." },
    ],
    access: "Compare the road and air options to Pokhara, then confirm the onward trailhead and return meeting point. Check ground and flight arrangements directly rather than assuming that a transfer is included.",
    timing: "Keep a flexible day around your trek. Lake and mountain visibility, road access and optional outdoor activities depend on conditions; no particular view or activity is guaranteed.",
    questions: [
      { question: "Is Pokhara itself the start of an Annapurna trek?", answer: "It is a useful gateway, but the walking start depends on the route and current access. Ask for the named trailhead and exactly which days cover transfers." },
      { question: "Should I add a rest day here?", answer: "If time allows, a flexible city day can reduce pressure on your return travel and give you space to recover. It is not a substitute for appropriate acclimatization or medical advice on the trail." },
    ],
    next: [{ href: "/destinations/nepal/annapurna-region", label: "Explore the Annapurna region" }, { href: arrival + "#poon-hill", label: "Poon Hill access" }, { href: arrival + "#annapurna-base-camp", label: "Annapurna Base Camp access" }],
    related: ["annapurna-region", "kathmandu-valley"],
    sources: [{ href: "https://ntb.gov.np/en/pokhara", label: "NTB: Pokhara" }, { href: "https://trade.ntb.gov.np/tourist-destination/annapurna-region/", label: "NTB: Annapurna access and region" }],
  },
  "annapurna-region": {
    role: "Trekking region",
    bestFor: "Forest and viewpoint walks or a demanding sanctuary trek.",
    overview: [
      { title: "Ghorepani & Poon Hill", body: "A shorter walking option with forested paths, substantial uphill steps and a mountain viewpoint. Compare the ascent and daily walking time, not just the number of nights." },
      { title: "Annapurna Base Camp", body: "A different commitment: a longer climb into the sanctuary through changing terrain and higher elevations. The appropriate ascent, overnight stops and safety plan require qualified review." },
      { title: "Beyond the headline trail", body: "The wider region includes varied valleys and climates. Do not assume the conditions, permits or difficulty on one Annapurna route apply to another." },
    ],
    access: "Use Pokhara as a planning gateway. Confirm the actual trailhead, road transfer, walking days, lodging, route exit and onward journey before paying for transport.",
    timing: "Spring and autumn are sensible starting points for the two featured routes, but rainfall, snowfall and access vary across the region. Compare season trade-offs and obtain current conditions from your operator.",
    questions: [
      { question: "Which is easier, Poon Hill or Annapurna Base Camp?", answer: "Poon Hill is the shorter introductory option, but sustained steps can still be demanding. ABC is a more substantial multi-day high-altitude journey. Review the daily plan and suitability before choosing." },
      { question: "Can I combine both routes?", answer: "Combined itineraries are possible to discuss with a qualified operator. Confirm additional walking days, overnight elevations, acclimatization and applicable permit or guide requirements; do not simply add the headline durations together." },
    ],
    next: [{ href: permits + "#poon-hill", label: "Poon Hill permit checks" }, { href: permits + "#annapurna-base-camp", label: "ABC permit checks" }, { href: arrival + "#annapurna-base-camp", label: "Annapurna trail access" }, { href: pack, label: "Trekking packing checklist" }],
    related: ["pokhara", "everest-region"],
    sources: [{ href: "https://ntb.gov.np/annapurnaregion", label: "NTB: Annapurna region" }, { href: "https://trade.ntb.gov.np/tourist-destination/annapurna-region/", label: "NTB: region and access" }],
  },
  "everest-region": {
    role: "High-altitude trekking region",
    bestFor: "Trekkers able to allow time for the Khumbu approach and acclimatization.",
    overview: [
      { title: "Namche Bazaar", body: "The Sherpa trading town is a well-known stop on the Khumbu approach. It can be part of an acclimatization plan, not a reason to rush onward." },
      { title: "Tengboche & the Khumbu", body: "Monastery and village landscapes lead toward the higher valley and glacier country. Respect local practices and confirm the route stages and conditions." },
      { title: "Everest Base Camp", body: "Reaching base camp on foot is not climbing Everest. It remains a strenuous high-altitude undertaking; plan the sleeping elevations, ascent and descent with qualified professionals." },
    ],
    access: "A common approach uses Lukla, but the departure airport can vary between Kathmandu and Ramechhap. Ask where the flight starts, who arranges the ground journey, and how delays or rebooking would be handled.",
    timing: "Spring and autumn are starting points for planning. Keep time for gradual ascent, descent, weather disruption and onward travel. Do not shorten acclimatization to make a flight connection.",
    questions: [
      { question: "Can I fit Everest Base Camp into a short holiday?", answer: "Treat it as a longer journey with separate access, acclimatization and return buffers. If the available time does not fit a qualified operator's plan, compare a shorter route rather than compressing the ascent." },
      { question: "What happens if the Lukla flight is delayed?", answer: "Ask the ticket provider about rebooking, refunds and additional accommodation or transfer costs. Keep a realistic margin before your international flight and use qualified advice for any alternate access." },
    ],
    next: [{ href: arrival + "#lukla", label: "Lukla flight and airport check" }, { href: permits + "#everest-base-camp", label: "Everest route permit checks" }, { href: pack, label: "Prepare your trekking kit" }, { href: "/faqs#preparing", label: "Altitude and preparation questions" }],
    related: ["kathmandu-valley", "annapurna-region"],
    sources: [{ href: "https://ntb.gov.np/en/everest", label: "NTB: Everest region" }, { href: "https://ntb.gov.np/everest-base-camp", label: "NTB: Everest Base Camp route" }, { href: "https://taraair.com/blogDesc.jsp?id=Kathmandu+vs.+Ramechhap+Flights+to+Lukla", label: "Tara Air: departure airport routing" }, { href: "https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes", label: "CDC: high-altitude travel" }],
  },
  chitwan: {
    role: "Lowland nature add-on",
    bestFor: "A distinct wildlife chapter when the schedule allows.",
    overview: [
      { title: "A different landscape", body: "Chitwan National Park protects lowland forests, grasslands and rivers, with wildlife including one-horned rhinoceroses. Seeing any species is never guaranteed." },
      { title: "Observe respectfully", body: "Consider responsible birdwatching or guided nature observation. Confirm legal park access, activity methods, seasonal conditions and the guide's credentials." },
      { title: "Give the lowlands time", body: "Treat Chitwan as a separate nature chapter, not another rushed stop squeezed between a mountain trek and an international flight." },
    ],
    access: "Compare road and air access with the actual lodge location and onward connection. Confirm park entry, accommodation, transfers and an appropriate local nature guide before choosing activities.",
    timing: "Seasonal heat, rain, river and park conditions affect what is appropriate. Check current access and activity restrictions; do not plan around promised species sightings.",
    questions: [
      { question: "Does adding Chitwan make sense after a trek?", answer: "It can be a rewarding contrast if you have enough time for the extra journey and a flexible return. Keep the required mountain safety and travel buffers intact." },
      { question: "Will I definitely see a rhino?", answer: "No. Wildlife moves naturally and conditions vary. Choose responsible observation methods and never ask a guide to approach or disturb an animal for a photograph." },
    ],
    next: [{ href: responsible, label: "Responsible travel and wildlife questions" }, { href: arrival, label: "Plan onward transport and return time" }, { href: compare, label: "Compare trekking routes first" }],
    related: ["pokhara", "kathmandu-valley"],
    sources: [{ href: "https://ntb.gov.np/chitwan", label: "NTB: Chitwan" }, { href: "https://ntb.gov.np/birdwatching-in-chitwan", label: "NTB: birdwatching in Chitwan" }],
  },
};
