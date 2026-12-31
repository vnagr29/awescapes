// Selected geographic landmarks only. Values are indicative descriptions from
// official tourism/conservation publications, not daily gains or sleeping heights.
type Reference = { label: string; href: string };
type Landmark = { name: string; metres: number; kind: string; source: Reference };
type Orientation = { points: Landmark[]; note: string; question: string };

const ntbOverview = {label:"NTB trekking overview",href:"https://ntb.gov.np/en/top-trekking-destination-in-nepal-for-the-ultimate-himalayan-experience"};
const ntbRural = {label:"NTB rural tourism reference, p. 165",href:"https://trade.ntb.gov.np/wp-content/uploads/2023/04/rural-tourism.pdf#page=165"};
const acap = {label:"NTNC Annapurna Conservation Area report, route profile (PDF p. 103)",href:"https://ntnc.org.np/sites/default/files/doc_publication/2026-06/ACAP_Annual_report_2024-2025.pdf#page=103"};
const langtang = {label:"NTB Natural Treasures of Nepal, route table (PDF p. 29)",href:"https://trade.ntb.gov.np/wp-content/uploads/2023/04/natural-treasures-of-nepal-insides.pdf#page=29"};
const everest = {label:"NTB Everest region",href:"https://trade.ntb.gov.np/tourist-destination/everest-region-2"};
const tengboche = {label:"NTB Tengboche Monastery",href:"https://ntb.gov.np/en/tengboche-monastery--solu"};
const safety = {label:"NTB mountain safety and clinic locations",href:"https://ntb.gov.np/plan-your-trip/before-you-come/safety-in-the-mountains"};
const mcap = {label:"NTNC Manaslu Conservation Area annual report (2012, PDF p. 15)",href:"https://www.ntnc.org.np/sites/default/files/doc_publication/2018-11/Annual%20Report_2012.pdf#page=15"};
const manasluOlder = {label:"NTB Natural Treasures of Nepal (PDF p. 59)",href:"https://trade.ntb.gov.np/wp-content/uploads/2023/04/natural-treasures-of-nepal-insides.pdf#page=59"};
export const trekAltitude: Record<string, Orientation> = {
  "poon-hill": {
    points:[
      {name:"Ghorepani",metres:2834,kind:"Village",source:ntbRural},
      {name:"Poon Hill",metres:3210,kind:"Viewpoint",source:ntbOverview},
    ],
    note:"The viewpoint is not a proposed place to sleep; the approach and return can vary.",
    question:"Where would we sleep on each approach night, and what alternatives are available if the stairs or weather slow us down?",
  },
  "annapurna-base-camp": {
    points:[
      {name:"Chhomrong",metres:2170,kind:"Village",source:acap},
      {name:"Deurali",metres:3200,kind:"Trail landmark",source:acap},
      {name:"Machhapuchhre Base Camp",metres:3700,kind:"Base camp area",source:acap},
      {name:"Annapurna Base Camp",metres:4130,kind:"Base camp area",source:ntbOverview},
    ],
    note:"Intermediate figures are approximate readings of the conservation project's route profile, not surveyed lodge heights or a planned daily ascent.",
    question:"What are the proposed sleeping elevations on the sanctuary approach, and how would the itinerary change in adverse weather?",
  },
  "langtang-valley": {
    points:[
      {name:"Syabrubesi",metres:1420,kind:"Road-access settlement",source:langtang},
      {name:"Lama Hotel",metres:2581,kind:"Trail settlement",source:langtang},
      {name:"Langtang village",metres:3307,kind:"Village",source:langtang},
      {name:"Kyanjin",metres:3800,kind:"Upper-valley settlement",source:langtang},
    ],
    note:"The older NTB table gives representative elevations; optional ridge walks are not part of these points and may be much higher.",
    question:"Which intermediate overnight stops will suit our experience, and can we skip any higher side trips without disrupting the return?",
  },
  "everest-base-camp": {
    points:[
      {name:"Namche Bazaar",metres:3500,kind:"Settlement",source:everest},
      {name:"Tengboche Monastery",metres:3867,kind:"Monastery landmark",source:tengboche},
      {name:"Pheriche",metres:4250,kind:"Aid-post location",source:safety},
      {name:"Everest Base Camp",metres:5350,kind:"Base camp landmark",source:safety},
    ],
    note:"Pheriche is one possible upper-valley approach; base camp is a landmark, not a proposed overnight stop. The aid-post elevations are location references, not promises of medical facilities being open.",
    question:"Which acclimatization days and sleeping elevations are proposed, and what descent and flight-delay contingencies are included?",
  },
  "manaslu-circuit": {
    points:[
      {name:"Jagat",metres:1370,kind:"Conservation-area settlement",source:mcap},
      {name:"Samdo",metres:3830,kind:"Upper-valley settlement",source:mcap},
      {name:"Larkya La",metres:5160,kind:"High pass",source:ntbOverview},
    ],
    note:"The newer NTB overview lists the pass at about 5,160 m; an older NTB booklet lists 5,106 m. Treat the figures as orientation and verify the exact route and proposed sleeping elevations.",
    question:"Where would we acclimatize before the pass, and what is the safe alternative or turn-back plan if conditions change?",
  },
};
export const alternateManasluSource = manasluOlder;
