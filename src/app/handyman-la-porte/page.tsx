import type { Metadata } from "next";

import TownLanding from "@/components/sections/TownLanding";

export const metadata: Metadata = {
  title: "Handyman in La Porte, IN",
  description:
    "Insured handyman in La Porte, IN. Drywall repair, minor plumbing, doors, ceiling fans, TV mounting, siding, rental turnovers and more. 5.0 stars, 18 Google reviews. Call or text (574) 334-8410.",
};

export default function Page() {
  return (
    <TownLanding
      page={{
        town: "La Porte",
        heading: "La Porte handyman help, pictures first, no runaround.",
        intro: "Rabbit's Foot now serves La Porte with the same insured, owner-operated handyman service Michiana customers rate 5.0 stars: drywall, ceilings, doors, minor plumbing, siding, and more.",
        localNote: "La Porte homes and lake-area properties take a beating from weather: loose siding, worn decks, water-stained ceilings. Text us pictures of the damage and we will price the repair before making the trip.",
        services: [
      "Siding repair",
      "Ceiling repair and texture matching",
      "Deck repair",
      "Minor plumbing",
      "Storm door installation",
      "Drywall and painting",
        ],
        photos: [
      { src: "/work/gallery/siding-repair/siding-04-after-closeup.webp", alt: "Siding repair and color match in Michiana" },
      { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-03-after.webp", alt: "Kitchen ceiling drywall repair and texture matching in Michiana" },
      { src: "/work/gallery/deck-boards/deck-03-after.webp", alt: "Deck board replacement in Michiana" },
      { src: "/work/gallery/tub-shower/tub-04-after.webp", alt: "Tub and shower replacement by Rabbit's Foot Handyman Services in Michiana" },
        ],
      }}
    />
  );
}
