import type { Metadata } from "next";

import TownLanding from "@/components/sections/TownLanding";

export const metadata: Metadata = {
  title: "Handyman in South Bend, IN",
  description:
    "Insured handyman in South Bend, IN. Drywall repair, minor plumbing, doors, ceiling fans, TV mounting, siding, rental turnovers and more. 5.0 stars, 18 Google reviews. Call or text (574) 334-8410.",
};

export default function Page() {
  return (
    <TownLanding
      page={{
        town: "South Bend",
        heading: "Handyman services in South Bend, done right the first time.",
        intro: "Rabbit's Foot Handyman Services helps South Bend homeowners, landlords, and property managers knock out repairs without chasing a crew. Drywall, doors, minor plumbing, ceiling fans, TV mounting, and the punch list that keeps growing.",
        localNote: "Older South Bend homes come with plaster cracks, sticking doors, tired bathrooms, and ceilings that have seen a leak or two. That is exactly the work we do every week, from tub replacements to texture-matched ceiling repairs.",
        services: [
      "Drywall and ceiling repair",
      "Bathroom and tub repairs",
      "Minor plumbing",
      "Door repair and hardware",
      "Rental turnovers",
      "Painting and touch-ups",
        ],
        photos: [
      { src: "/work/gallery/tub-shower/tub-04-after.webp", alt: "Tub and shower replacement by Rabbit's Foot Handyman Services in Michiana" },
      { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-03-after.webp", alt: "Kitchen ceiling drywall repair and texture matching in Michiana" },
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-03-after.webp", alt: "Bedroom ceiling repair and pendant light installation in Michiana" },
      { src: "/work/gallery/window-sill/sill-03-after.webp", alt: "Kitchen window sill repair in Michiana" },
        ],
      }}
    />
  );
}
