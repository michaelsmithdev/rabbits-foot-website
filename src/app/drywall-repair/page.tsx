import type { Metadata } from "next";

import TownLanding from "@/components/sections/TownLanding";

export const metadata: Metadata = {
  title: "Drywall Repair in Mishawaka, South Bend and Michiana",
  description:
    "Drywall and ceiling repair with texture matching in Mishawaka, South Bend, Granger, Elkhart and La Porte, IN. Holes, cracks, water damage. 5.0 stars, 18 Google reviews. Call or text (574) 334-8410.",
};

export default function Page() {
  return (
    <TownLanding
      page={{
        town: "Michiana",
        heading: "Drywall repair that disappears into the wall.",
        intro:
          "Holes, cracks, dents, and water-damaged ceilings repaired, textured to match, and painted so you cannot tell where the damage was. Serving Mishawaka, South Bend, Granger, Elkhart, and La Porte.",
        localNote:
          "Most drywall jobs start with a picture. Text us the damage and we will price the patch, texture match, and paint before scheduling. Ceiling leaks get cut out properly, not just painted over.",
        services: [
          "Hole and crack repair",
          "Ceiling repair",
          "Texture matching",
          "Water damage cut-out and patch",
          "Paint-ready finishing",
          "Repaired-area painting",
        ],
        photos: [
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-03-after.webp", alt: "Bedroom ceiling repair and pendant light installation in Michiana" },
      { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-03-after.webp", alt: "Kitchen ceiling drywall repair and texture matching in Michiana" },
      { src: "/work/gallery/window-sill/sill-03-after.webp", alt: "Kitchen window sill repair in Michiana" },
      { src: "/work/gallery/tub-shower/tub-04-after.webp", alt: "Tub and shower replacement by Rabbit's Foot Handyman Services in Michiana" },
        ],
      }}
    />
  );
}
