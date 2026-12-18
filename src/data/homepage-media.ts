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

// Shared image selection for homepage, discovery cards and detail pages.
export const experienceMedia: Record<string, TravelMedia> = {
  "annapurna-trail-days": homepageMedia.trail,
  "kathmandu-at-your-pace": homepageMedia.courtyard,
  "pokhara-slow-mornings": homepageMedia.lake,
  "chitwan-nature-pause": homepageMedia.wildlife,
  "everest-region-trek": homepageMedia.hero,
  "heritage-and-handmade": homepageMedia.pottery,
  "chitwan-birdlife-and-quiet-mornings": homepageMedia.wildlife,
  "pokhara-rest-and-explore": homepageMedia.lake,
};
export const destinationMedia: Record<string, TravelMedia> = {
  "kathmandu-valley": homepageMedia.stupa,
  pokhara: homepageMedia.lake,
  "annapurna-region": homepageMedia.ridge,
  chitwan: homepageMedia.wildlife,
  "everest-region": homepageMedia.hero,
};
