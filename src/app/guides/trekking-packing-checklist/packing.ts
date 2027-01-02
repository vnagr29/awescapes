export const packingGroups = [
  { title: "Wear on the trail", items: [
    {name:"Broken-in trekking footwear", detail:"Try it on hills before leaving; pair with comfortable hiking socks."},
    {name:"Breathable base layers", detail:"Choose layers you can switch as effort and temperature change."},
    {name:"Warm mid-layer and insulated jacket", detail:"Check the warmth needed for your actual sleeping elevations and season."},
    {name:"Waterproof and windproof outer layers", detail:"Rain and mountain wind can arrive even on a bright day."},
    {name:"Warm hat, sun hat and gloves", detail:"Plan for both strong sun and colder mornings."},
  ]},
  { title: "Keep in your daypack", items: [
    {name:"Water bottle and suitable treatment method", detail:"Confirm reliable refill options and safe water treatment on your route."},
    {name:"Sun protection and sunglasses", detail:"Pack sunscreen and lip protection; discuss snow glare where relevant."},
    {name:"Headlamp and spare power", detail:"Useful before sunrise, at lodges and during power outages."},
    {name:"Personal first-aid supplies and usual medication", detail:"Ask a travel-health professional what is appropriate for you."},
    {name:"Offline route information and emergency contacts", detail:"Do not rely on signal or an app instead of a qualified guide."},
  ]},
  { title: "For the nights", items: [
    {name:"Dry sleeping clothes", detail:"Keep them separate from damp trail clothing."},
    {name:"Sleep system confirmed with the operator", detail:"Verify bedding, sleeping bag warmth and whether rental is suitable."},
    {name:"Toiletries and waste bags", detail:"Bring essentials and carry out rubbish where disposal is unavailable."},
    {name:"Power bank and charging cables", detail:"Confirm charging arrangements; carry batteries according to airline rules."},
  ]},
  { title: "Before you leave", items: [
    {name:"Passport and copies of key documents", detail:"Keep copies separately and accessible offline."},
    {name:"Route-specific permit and guide arrangements", detail:"Confirm requirements with the official authorities and licensed provider."},
    {name:"Insurance with the correct activity and altitude cover", detail:"Check medical treatment, evacuation, exclusions and maximum altitude in writing."},
    {name:"Emergency and weather contingency plan", detail:"Confirm who to call, alternatives, rest days and turn-back decisions."},
    {name:"Confirmed luggage and equipment limits", detail:"Check airline, porter and operator limits; avoid unnecessary weight."},
  ]},
] as const;
