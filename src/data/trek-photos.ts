// The five route photographs are third-party documentary images, not AweEscapes
// customers, staff or operating evidence. Source-specific permissions apply to
// the image files only (see public/images/treks/ATTRIBUTION.md).
export type TrekPhotograph = {
  src: string; width: number; height: number; alt: string; caption: string;
  author: string; source: string; license: "CC0 1.0" | "CC BY 4.0" | "CC BY-SA 4.0";
  licenseUrl: string; position?: string;
};
const cc0 = "https://creativecommons.org/publicdomain/zero/1.0/";
const ccBy = "https://creativecommons.org/licenses/by/4.0/";
const ccBySa = "https://creativecommons.org/licenses/by-sa/4.0/";
export const trekPhotos: Record<string, TrekPhotograph> = {
  "poon-hill": {
    src:"/images/treks/poon-hill.webp", width:1100, height:733,
    alt:"A stone walking path with prayer flags in the golden sunrise light near Poon Hill",
    caption:"Morning light on Poon Hill", author:"Ali Sabbagh",
    source:"https://commons.wikimedia.org/wiki/File:Himalaya_sunrise1.jpg",license:"CC0 1.0",licenseUrl:cc0,position:"center 57%",
  },
  "annapurna-base-camp": {
    src:"/images/treks/annapurna-base-camp.webp",width:1100,height:733,
    alt:"Snow-covered Annapurna mountain face beneath a deep blue sky, seen from the base camp area",
    caption:"The Annapurna massif from base camp",author:"Rosan Harmens",
    source:"https://commons.wikimedia.org/wiki/File:Annapurna_Base_Camp,_Ghandruk,_Nepal.jpg",license:"CC0 1.0",licenseUrl:cc0,position:"center 45%",
  },
  "langtang-valley": {
    src:"/images/treks/langtang-valley.webp",width:1100,height:825,
    alt:"Snow-covered peaks and brown ridges of Langtang Himal seen from Kyanjin Ri",
    caption:"Views from Kyanjin Ri, Langtang",author:"Deodar16",
    source:"https://commons.wikimedia.org/wiki/File:Langtang_Himal_from_Kyanjin_Ri.jpg",license:"CC0 1.0",licenseUrl:cc0,position:"center 45%",
  },
  "everest-base-camp": {
    src:"/images/treks/everest-base-camp.webp",width:1100,height:733,
    alt:"Colourful buildings in the hillside settlement of Namche Bazaar in the Khumbu region",
    caption:"Namche Bazaar on the Everest approach",author:"© Vyacheslav Argenberg / www.vascoplanet.com",
    source:"https://commons.wikimedia.org/wiki/File:Namche_Bazaar,_Mountains,_Nepal.jpg",license:"CC BY 4.0",licenseUrl:ccBy,position:"center 55%",
  },
  "manaslu-circuit": {
    src:"/images/treks/manaslu-circuit.webp",width:1100,height:619,
    alt:"Two distant trekkers on a rocky trail framed by Himalayan peaks and a larch tree near Shyala",
    caption:"Trail near the Shyala–Samagaun bridge",author:"Nrik kiran (Kiran Dhukuchhu / kiranfotoz)",
    source:"https://commons.wikimedia.org/wiki/File:Manaslu_Circuit_Trek.jpg",license:"CC BY-SA 4.0",licenseUrl:ccBySa,position:"center 65%",
  },
};
