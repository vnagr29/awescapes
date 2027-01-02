import { categories } from "./content";
import { destinationMedia, editorialTrekMedia } from "./homepage-media";

const details = {
  trekking: {
    title: "Trekking and hiking in Nepal",
    description: "Compare five classic Nepal trekking routes by time, effort, altitude landmarks and season, then explore ideas for a personal walking journey.",
    media: editorialTrekMedia.poonHill,
    considerations: ["Previous walking experience and the time you have", "Daily effort, terrain and route-specific altitude considerations", "Confirmed guides, equipment, accommodation and contingency arrangements"],
    guide: "choosing-a-nepal-trek",
  },
  culture: {
    title: "Culture and local life in Nepal",
    description: "Take a closer look at heritage architecture, neighborhood life and traditional craft, with time for curiosity and respectful encounters.",
    media: destinationMedia["kathmandu-valley"],
    considerations: ["Architecture, food, creative traditions and personal interests", "Venue access, opening times and permission to photograph", "Appropriate hosts, workshop availability and a flexible pace"],
    guide: "nepal-itinerary-planning",
  },
  wildlife: {
    title: "Nature and wildlife in Nepal",
    description: "Build a journey around patient observation, quiet mornings and respectful encounters with the natural world.",
    media: destinationMedia.chitwan,
    considerations: ["The type of observation and activities you enjoy", "Responsible wildlife practices and appropriately qualified guides", "Access, weather and the possibility of changing plans; sightings are never guaranteed"],
    guide: "your-first-nepal-journey",
  },
  "slow-travel": {
    title: "Slow travel and retreats in Nepal",
    description: "Choose fewer stops and give yourself room to explore, rest and enjoy the small details of each place.",
    media: destinationMedia.pokhara,
    considerations: ["How much unplanned time you would enjoy", "Accommodation comfort, mobility needs and optional experiences", "Length of journeys between places and a pace suited to your group"],
    guide: "choose-your-travel-pace",
  },
};
export const collections = categories.map(category => ({
  ...category, ...details[category.slug as keyof typeof details],
}));
