import { trekPhotos, type TrekPhotograph } from "./trek-photos";

// Replace these concept records once authentic photography and rights are verified.
export type TravelMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  location: string;
  source: string;
  credit: string;
  permission: string;
  status: "placeholder" | "needs-review" | "approved";
  focalPoint: string;
  mobileFocalPoint?: string;
  attribution?: { caption: string; license: string; licenseUrl: string };
};

function concept(file: string, alt: string, location: string, height: number, focalPoint = "center"): TravelMedia {
  return {
    src: "/images/home/" + file + ".webp", width: 510, height, alt: "AI-generated concept: " + alt,
    location, source: "OpenAI image generation, 2026-12-17", credit: "AweEscapes concept imagery",
    permission: "Preview only; replace with authorized, geographically verified photography before launch.",
    status: "placeholder", focalPoint,
  };
}

export const homepageMedia = {
  adventureHero: {
    ...concept("adventure-hero", "a smiling group of hikers in front of snow-covered Himalayan-inspired mountains", "Himalaya-inspired composite; not a verified route", 739),
    width: 1920, source: "OpenAI image generation, 2026-12-18",
    focalPoint: "center 53%", mobileFocalPoint: "73% center",
  },
  hero: {
    ...concept("hero", "two hikers on a forested mountain trail beneath a sunrise-lit Himalayan ridge", "Himalaya-inspired composite; not a verified route", 887),
    width: 1774, alt: "AI-generated concept: hikers on a Himalayan-inspired trail at sunrise",
    focalPoint: "center 56%", mobileFocalPoint: "76% 55%",
  },
  nepal: concept("nepal-culture", "a person in a red shawl near traditional temple architecture", "Kathmandu-inspired concept", 339),
  outbound: concept("outbound-bay", "a longtail boat in a turquoise bay framed by limestone cliffs", "Tropical Asia-inspired concept", 339),
  trail: concept("annapurna-trail", "a walker on a mountain path", "Annapurna-inspired concept", 339),
  lake: concept("pokhara-lake", "colorful boats on a lake below mountain foothills", "Pokhara-inspired concept", 338),
  wildlife: concept("wildlife", "a one-horned rhinoceros in green grass", "Chitwan-inspired concept", 338),
  stupa: concept("kathmandu-stupa", "a stupa with prayer flags at sunset", "Kathmandu-inspired concept", 338),
  ridge: concept("mountain-ridge", "sunlit snow peaks above forested ridges", "Annapurna-inspired concept", 341),
  pottery: concept("pottery", "an artisan and visitor sharing a pottery-making moment", "Fictional people and workshop", 341),
  courtyard: concept("kathmandu-courtyard", "traditional Newar-style heritage architecture", "Kathmandu-inspired concept", 341),
} satisfies Record<string, TravelMedia>;

// Credited documentary photography for geographic discovery, not operating evidence.
// Review status is intentionally retained until the final brand/launch approval.
function fromTrek(photo: TrekPhotograph, location: string): TravelMedia {
  return {src:photo.src,width:photo.width,height:photo.height,alt:photo.alt,location,
    source:photo.source,credit:photo.author,permission:photo.license,status:"needs-review",
    focalPoint:photo.position ?? "center",attribution:{caption:photo.caption,license:photo.license,licenseUrl:photo.licenseUrl}};
}
function region(file: string, height: number, location: string, alt: string, caption: string, credit: string, source: string, focalPoint: string): TravelMedia {
  return {src:`/images/regions/${file}.webp`,width:1100,height,location,alt,source,credit,
    permission:"CC BY-SA 4.0",status:"needs-review",focalPoint,
    attribution:{caption,license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
}
export const destinationMedia: Record<string, TravelMedia> = {
  "kathmandu-valley": region("kathmandu",825,"Boudhanath, Kathmandu","White Boudhanath stupa, its golden tower and prayer flags beneath a blue sky","Boudhanath stupa, Kathmandu","Deepacee","https://commons.wikimedia.org/wiki/File:Boudhanath_Stupa_in_sunny_day.jpg","78% 60%"),
  pokhara: region("pokhara",733,"Phewa Lake, Pokhara","Colorful wooden boats on Phewa Lake below wooded hills","Boats on Phewa Lake, Pokhara","Innertruth108","https://commons.wikimedia.org/wiki/File:Phewa-Lake_Pokhara.jpg","center 70%"),
  "annapurna-region": fromTrek(trekPhotos["annapurna-base-camp"],"Annapurna Base Camp area"),
  chitwan: region("chitwan",693,"Chitwan National Park","A greater one-horned rhinoceros partly submerged in water","Rhinoceros in Chitwan National Park","Gerd Eichmann","https://commons.wikimedia.org/wiki/File:Chitwan-Nashorn-10-2013-gje.jpg","65% 45%"),
  "everest-region": fromTrek(trekPhotos["everest-base-camp"],"Namche Bazaar, Khumbu"),
};

// Documentary photography reused for editorial planning, with its original
// caption and individual license preserved at every display.
export const editorialTrekMedia = {
  poonHill: fromTrek(trekPhotos["poon-hill"], "Poon Hill"),
  langtang: fromTrek(trekPhotos["langtang-valley"], "Kyanjin Ri, Langtang"),
  manaslu: fromTrek(trekPhotos["manaslu-circuit"], "Shyala–Samagaun bridge, Manaslu"),
};

// Location context for sample journeys, not photographs of the proposed
// itinerary, a particular workshop, or a promised wildlife sighting.
export const experienceMedia: Record<string, TravelMedia> = {
  "annapurna-trail-days": editorialTrekMedia.poonHill,
  "kathmandu-at-your-pace": destinationMedia["kathmandu-valley"],
  "pokhara-slow-mornings": destinationMedia.pokhara,
  "chitwan-nature-pause": destinationMedia.chitwan,
  "everest-region-trek": destinationMedia["everest-region"],
  "heritage-and-handmade": destinationMedia["kathmandu-valley"],
  "chitwan-birdlife-and-quiet-mornings": destinationMedia.chitwan,
  "pokhara-rest-and-explore": destinationMedia.pokhara,
};

// Documentary editorial context, always displayed with its source credit.
function editorialPhoto(file:string,width:number,height:number,location:string,alt:string,caption:string,credit:string,source:string,focalPoint:string):TravelMedia {
  return {src:`/images/editorial/${file}.webp`,width,height,location,alt,source,credit,
    permission:"CC BY-SA 4.0",status:"needs-review",focalPoint,
    attribution:{caption,license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
}
export const documentaryMedia = {
  everestTrekkersHero: { ...editorialPhoto("everest-trekkers-hero",1440,960,"Everest region, Nepal","Two trekkers seen from behind walking among snow-covered rocks beneath Himalayan mountains","Trekkers in the Everest region · October 2014","Agnes Kwong","https://commons.wikimedia.org/wiki/File:Trekkers_in_the_Everest_region.jpg","center bottom"), mobileFocalPoint:"55% bottom" },
  dalBhat: editorialPhoto("dal-bhat",1100,825,"Nepali cuisine; exact dining location not recorded","A metal plate of rice and vegetable accompaniments beside a bowl of dal","Dal bhat and accompaniments","Gaurav Dhwaj Khadka","https://commons.wikimedia.org/wiki/File:Dal_bhat.jpg","center"),
  langtangTrekker: editorialPhoto("langtang-trekker",1350,894,"Langtang, Nepal","A distant trekker on a green ridge looking over clouds and snow-covered Himalayan peaks","A trekker looking across the mountains from Langtang","Mohan K. Duwal","https://commons.wikimedia.org/wiki/File:A_trekker_enjoying_the_beauty_of_Langtang,_Nepal.jpg","center bottom"),
  annapurnaSnow: editorialPhoto("annapurna-snow",960,1200,"Annapurna Base Camp approach","Two distant trekkers following footprints across snow beneath Annapurna's peaks","Approaching Annapurna Base Camp after snowfall · April 2017","Dixyant","https://commons.wikimedia.org/wiki/File:Trekkers_marching_towards_the_base_camp_,_Annapurna_Base_Camp.jpg","center"),
};
