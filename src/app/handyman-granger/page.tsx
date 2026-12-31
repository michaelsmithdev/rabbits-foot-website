import type { Metadata } from "next";

import TownLanding from "@/components/sections/TownLanding";

export const metadata: Metadata = {
  title: "Handyman in Granger, IN",
  description:
    "Insured handyman in Granger, IN. Drywall repair, minor plumbing, doors, ceiling fans, TV mounting, siding, rental turnovers and more. 5.0 stars, 18 Google reviews. Call or text (574) 334-8410.",
};

export default function Page() {
  return (
    <TownLanding
      page={{
        town: "Granger",
        heading: "Granger handyman for repairs, installs, and punch lists.",
        intro: "Granger homeowners call Rabbit's Foot for clean, careful work: TV mounting, ceiling fans, drywall repair, painting, flooring and tile fixes, and furniture assembly, all from one insured local owner-operator.",
        localNote: "Newer Granger homes still need the small stuff handled right: a mounted TV with tidy cords, a fan swapped safely, a dented wall made invisible. Send pictures and get a straight price before we ever roll up.",
        services: [
      "TV mounting",
      "Ceiling fan installation",
      "Drywall repair and texture matching",
      "Flooring and tile repair",
      "Furniture assembly",
      "Painting and touch-ups",
        ],
        photos: [
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-03-after.webp", alt: "Bedroom ceiling repair and pendant light installation in Michiana" },
      { src: "/work/gallery/deck-boards/deck-03-after.webp", alt: "Deck board replacement in Michiana" },
      { src: "/work/gallery/tub-shower/tub-04-after.webp", alt: "Tub and shower replacement by Rabbit's Foot Handyman Services in Michiana" },
      { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-03-after.webp", alt: "Kitchen ceiling drywall repair and texture matching in Michiana" },
        ],
      }}
    />
  );
}
