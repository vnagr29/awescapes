// Editorial route orientation, not confirmed AweEscapes inventory. Time bands are
// planning allowances, not schedules; route/conditions/acclimatization govern the plan.
export const trekSources = {
  destinations: "https://ntb.gov.np/en/top-trekking-destination-in-nepal-for-the-ultimate-himalayan-experience",
  annapurna: "https://ntb.gov.np/annapurnaregion",
  langtang: "https://ntb.gov.np/en/langtang",
  everest: "https://ntb.gov.np/en/everest",
  permits: "https://ntb.gov.np/en/plan-your-trip/before-you-come/tims-card",
  restricted: "https://ntb.gov.np/en/plan-your-trip/before-you-come/trekking-permit",
  altitude: "https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes",
};
// Route character is an editorial browsing aid, drawn from the route notes
// and sources below. It is not an assessment of ability or conditions.
export const trekInterests = {
  forest: "Forest & mountain views",
  villages: "Villages & valleys",
  basecamp: "Iconic base camps",
  remote: "Remote high passes",
} as const;
export type TrekInterest = keyof typeof trekInterests;
// Only known editorial categories may initialize the discovery filter.
export function isTrekInterest(value: string | null): value is TrekInterest {
  return value !== null && Object.prototype.hasOwnProperty.call(trekInterests, value);
}
export type TrekRoute = {
  slug: string;
  name: string; region: string; interests: TrekInterest[]; time: "short" | "week" | "long";
  timeLabel: string; effort: "intro" | "strong" | "advanced"; effortLabel: string;
  landmark: string; route: string; reason: string; consideration: string;
  season: string; source: string;
};
export const trekRoutes: TrekRoute[] = [
  { slug:"poon-hill",name:"Ghorepani & Poon Hill",region:"Annapurna",interests:["forest","villages"],time:"short",timeLabel:"Several walking days + transfers",effort:"intro",effortLabel:"Introductory, not effortless",landmark:"Poon Hill · 3,210 m",route:"Ghorepani → Poon Hill",reason:"Forest paths and a viewpoint looking across the Annapurna and Dhaulagiri ranges.",consideration:"Expect sustained uphill steps; plan a pace that suits your group and allow for access time.",season:"Spring / autumn starting point",source:trekSources.destinations },
  { slug:"annapurna-base-camp",name:"Annapurna Base Camp",region:"Annapurna",interests:["basecamp"],time:"week",timeLabel:"Around a week or longer on trail + transfers",effort:"strong",effortLabel:"Demanding multi-day trek",landmark:"Annapurna Base Camp · 4,130 m",route:"Annapurna valleys → Machhapuchhre Base Camp → ABC",reason:"Mountain scenery changes as you climb from inhabited valleys into the enclosed sanctuary.",consideration:"Reserve time for gradual ascent; confirm route conditions, high-altitude exposure and return arrangements.",season:"Spring / autumn starting point",source:trekSources.destinations },
  { slug:"langtang-valley",name:"Langtang Valley",region:"Langtang",interests:["forest","villages"],time:"week",timeLabel:"Around a week or longer on trail + road access",effort:"strong",effortLabel:"Demanding multi-day trek",landmark:"Kyanjin · approx. 3,800 m",route:"Syabrubesi → Langtang Valley → Kyanjin Gompa",reason:"A valley journey where village life and forest give way to alpine scenery.",consideration:"Optional ridge walks change the effort and altitude considerably. Allow road travel and contingency time.",season:"March–May / October–November",source:trekSources.langtang },
  { slug:"everest-base-camp",name:"Everest Base Camp",region:"Khumbu",interests:["villages","basecamp"],time:"long",timeLabel:"Allow two weeks or more including buffers",effort:"advanced",effortLabel:"High-altitude endurance",landmark:"Everest Base Camp · approx. 5,350 m",route:"Namche Bazaar → Tengboche area → Khumbu Glacier / base camp",reason:"An iconic approach to the Everest region with time to learn about Sherpa communities.",consideration:"Do not compress acclimatization. Allow for access delays, a safe descent and independent assessment of suitability.",season:"Spring / autumn starting point",source:trekSources.everest },
  { slug:"manaslu-circuit",name:"Manaslu Circuit",region:"Manaslu",interests:["villages","remote"],time:"long",timeLabel:"Allow two weeks or more including buffers",effort:"advanced",effortLabel:"Remote, high-pass trek",landmark:"Larkya La · 5,160 m",route:"Manaslu circuit → Larkya La",reason:"A longer circuit linking remote settlements and high Himalayan landscapes.",consideration:"Restricted-area permits and proper logistical support are essential; verify route access and weather before booking.",season:"Spring / autumn starting point",source:trekSources.destinations },
];
