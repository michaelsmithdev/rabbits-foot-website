import type { Metadata } from "next";

import TownLanding from "@/components/sections/TownLanding";

export const metadata: Metadata = {
  title: "Handyman in Elkhart, IN",
  description:
    "Insured handyman in Elkhart, IN. Drywall repair, minor plumbing, doors, ceiling fans, TV mounting, siding, rental turnovers and more. 5.0 stars, 18 Google reviews. Call or text (574) 334-8410.",
};

export default function Page() {
  return (
    <TownLanding
      page={{
        town: "Elkhart",
        heading: "Elkhart handyman services for homes, rentals, and businesses.",
        intro: "From Elkhart rental turnovers to commercial door and restroom repairs, Rabbit's Foot handles the maintenance work that keeps properties rent-ready and open for business.",
        localNote: "Elkhart landlords and managers use us for turnover punch lists, siding and deck repairs, and commercial maintenance with before and after photos on every job, so you can see exactly what got done.",
        services: [
      "Rental turnovers",
      "Siding repair",
      "Deck repair",
      "Commercial maintenance",
      "Drywall and painting",
      "Door hardware and weatherstripping",
        ],
        photos: [
      { src: "/work/gallery/siding-repair/siding-04-after-closeup.webp", alt: "Siding repair and color match in Michiana" },
      { src: "/work/gallery/deck-boards/deck-03-after.webp", alt: "Deck board replacement in Michiana" },
      { src: "/work/gallery/tub-shower/tub-04-after.webp", alt: "Tub and shower replacement by Rabbit's Foot Handyman Services in Michiana" },
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-03-after.webp", alt: "Bedroom ceiling repair and pendant light installation in Michiana" },
        ],
      }}
    />
  );
}
