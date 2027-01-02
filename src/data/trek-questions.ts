// Original route-specific editorial questions. Answers rely on the route
// orientation and official references already presented on the detail pages.
// They do not claim an AweEscapes itinerary, service or package inclusion.
type Question = { question:string; answer:string; href:string; label:string };
export const trekQuestions: Record<string,Question[]> = {
 "poon-hill": [
  {question:"Is Poon Hill a good first trek?", answer:"It is a shorter foothill route, with steps and sustained hill walking rather than a long high-altitude expedition. Try consecutive uphill and downhill walks beforehand and discuss the pace with a qualified operator.", href:"/guides/choosing-a-nepal-trek",label:"Compare first-trek options"},
  {question:"Will I definitely see the sunrise?",answer:"No. The viewpoint offers mountain views in suitable weather, but cloud or rain can obscure them. Ask your operator about a flexible early-morning plan and a safe return if conditions change.",href:"/guides/nepal-trekking-seasons-permits#poon-hill",label:"Season and weather checks"},
  {question:"Where do I start from?",answer:"Pokhara is the usual gateway. Verify your road transfer, exact walking start and finish, transport time and lodge stops before agreeing to a short itinerary.",href:"/guides/nepal-trekking-arrival#poon-hill",label:"Plan your trail access"}
 ],
 "annapurna-base-camp": [
  {question:"How is ABC different from Poon Hill?",answer:"Annapurna Base Camp reaches a much higher enclosed mountain setting and requires more sustained walking and altitude planning. Poon Hill is a shorter foothill viewpoint. Choose based on your experience, time allowance and operator assessment, not just the destination name.",href:"/treks/poon-hill",label:"Compare Poon Hill"},
  {question:"Is the base camp the highest sleeping point?",answer:"The base camp landmark is approximately 4,130 m, but the overnight schedule and optional detours vary. Ask for actual sleeping elevations, rest and descent plans before confirming an itinerary.",href:"#altitude-orientation",label:"Review altitude landmarks"},
  {question:"What if the sanctuary trail has snow?",answer:"Conditions vary with the weather and season. Ask a qualified local operator for current trail access, snow and avalanche considerations, equipment requirements and a safe alternative if a section is closed.",href:"/guides/nepal-trekking-seasons-permits#annapurna-base-camp",label:"Season and permit checks"}
 ],
 "langtang-valley": [
  {question:"Can I reach Langtang without a mountain flight?",answer:"The main valley is reached by road north of Kathmandu. Confirm the current road condition, the planned trailhead and what will happen if a road transfer is delayed.",href:"/guides/nepal-trekking-arrival#langtang-valley",label:"Plan road access"},
  {question:"Do I have to climb above Kyanjin?",answer:"No higher ridge walk should be assumed. Kyanjin is itself an upper-valley destination; optional ascents change effort and altitude and must be assessed separately.",href:"#altitude-orientation",label:"Understand the altitude"},
  {question:"How can I visit villages respectfully?",answer:"Use local services where practical, follow your guide’s advice around homes and sacred places, and ask before photographing people. Verify actual lodging and guide arrangements.",href:"/responsible-travel",label:"Responsible travel guidance"}
 ],
 "everest-base-camp": [
  {question:"Does visiting base camp mean climbing Everest?",answer:"No. The trek is an approach to the base-camp area, not a summit expedition. It is still demanding because of prolonged altitude exposure. Confirm the route, altitude plan and fitness preparation.",href:"#altitude-orientation",label:"Review altitude landmarks"},
  {question:"What happens if the flight to Lukla is delayed?",answer:"Ask about the actual departure airport, road transfer if required, weather-linked delays and which extra costs are covered. Keep a realistic buffer before your international flight.",href:"/guides/nepal-trekking-arrival#lukla",label:"Plan Lukla access and delays"},
  {question:"Should Kala Patthar be part of every itinerary?",answer:"It is a higher optional viewpoint, not a mandatory part of reaching base camp or a guaranteed excursion. Discuss the day’s conditions, altitude and group readiness with your operator.",href:"#fit",label:"Review the trek trade-offs"}
 ],
 "manaslu-circuit": [
  {question:"Why is Manaslu different from other treks?",answer:"The remote circuit includes restricted-area logistics and a high pass. Verify the actual route, qualified guide, permits, lodging, emergency response and communications before making commitments.",href:"/guides/nepal-trekking-seasons-permits#manaslu-circuit",label:"Check restricted-area permissions"},
  {question:"Can I guarantee crossing Larkya La?",answer:"No. Pass conditions and health can change. Agree on an alternative or descent plan, spare time and what happens to costs if the route must change.",href:"#altitude-orientation",label:"Review pass and altitude orientation"},
  {question:"Can I make a solo booking?",answer:"Traveling alone and trekking independently are different. Ask a registered agency to confirm current restricted-area group and guide rules for your dates and nationality before arranging anything.",href:"https://immigration.gov.np/trekking-permit",label:"Nepal Immigration permit process"}
 ],
};
