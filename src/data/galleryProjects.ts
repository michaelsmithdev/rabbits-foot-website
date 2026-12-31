import type { WorkProject } from "@/data/workProjects";

// 82 approved job photos in 26 project categories, added 2026-12-31.
// Images are optimized WebP (max 1600px) decoded at build time from
// public/work/gallery/**/*.webp.b64.txt by scripts/decode-gallery-images.mjs,
// because the GitHub connector used for this change only pushes UTF-8 text.
// Replace the .b64.txt files with real .webp binaries when convenient and
// remove the decode step from the build script.
export const galleryProjects: WorkProject[] = [
  {
    slug: "tub-shower",
    category: "Residential work",
    title: "Tub and shower replacement",
    summary: "Bathroom remodeling and tub replacement in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/tub-shower/tub-04-after.webp", position: "50% 30%", alt: "Tub and shower replacement after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Tub and shower replacement" },
    beforeAfter: {
      before: { src: "/work/gallery/tub-shower/tub-01-before.webp", position: "50% 35%", alt: "Tub and shower replacement before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Tub and shower replacement" },
      after: { src: "/work/gallery/tub-shower/tub-04-after.webp", position: "50% 30%", alt: "Tub and shower replacement after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Tub and shower replacement" },
    },
    images: [
      { src: "/work/gallery/tub-shower/tub-01-before.webp", position: "50% 35%", alt: "Tub and shower replacement before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Tub and shower replacement" },
      { src: "/work/gallery/tub-shower/tub-02-during.webp", alt: "Tub and shower replacement during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Tub and shower replacement" },
      { src: "/work/gallery/tub-shower/tub-03-during.webp", alt: "Tub and shower replacement during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Tub and shower replacement" },
      { src: "/work/gallery/tub-shower/tub-04-after.webp", position: "50% 30%", alt: "Tub and shower replacement after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Tub and shower replacement" },
    ],
  },
  {
    slug: "bedroom-ceiling-tv",
    category: "Residential work",
    title: "Bedroom ceiling repair, paint and TV mounting",
    summary: "Drywall ceiling repair, painting and TV mounting in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/bedroom-ceiling-tv/bedroom-03-after.webp", position: "50% 8%", alt: "Bedroom ceiling repair, paint and TV mounting after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bedroom ceiling repair, paint and TV mounting" },
    beforeAfter: {
      before: { src: "/work/gallery/bedroom-ceiling-tv/bedroom-01-before.webp", position: "20% 50%", alt: "Bedroom ceiling repair, paint and TV mounting before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bedroom ceiling repair, paint and TV mounting" },
      after: { src: "/work/gallery/bedroom-ceiling-tv/bedroom-03-after.webp", position: "50% 8%", alt: "Bedroom ceiling repair, paint and TV mounting after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bedroom ceiling repair, paint and TV mounting" },
    },
    images: [
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-01-before.webp", position: "20% 50%", alt: "Bedroom ceiling repair, paint and TV mounting before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bedroom ceiling repair, paint and TV mounting" },
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-02-during.webp", alt: "Bedroom ceiling repair, paint and TV mounting during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Bedroom ceiling repair, paint and TV mounting" },
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-03-after.webp", position: "50% 8%", alt: "Bedroom ceiling repair, paint and TV mounting after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bedroom ceiling repair, paint and TV mounting" },
      { src: "/work/gallery/bedroom-ceiling-tv/bedroom-04-after.webp", alt: "Bedroom ceiling repair, paint and TV mounting after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bedroom ceiling repair, paint and TV mounting" },
    ],
  },
  {
    slug: "window-sill",
    category: "Residential work",
    title: "Kitchen window sill repair",
    summary: "Window sill and trim repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/window-sill/sill-03-after.webp", position: "50% 55%", alt: "Kitchen window sill repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen window sill repair" },
    beforeAfter: {
      before: { src: "/work/gallery/window-sill/sill-01-before.webp", position: "50% 50%", alt: "Kitchen window sill repair before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Kitchen window sill repair" },
      after: { src: "/work/gallery/window-sill/sill-03-after.webp", position: "50% 55%", alt: "Kitchen window sill repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen window sill repair" },
    },
    images: [
      { src: "/work/gallery/window-sill/sill-01-before.webp", position: "50% 50%", alt: "Kitchen window sill repair before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Kitchen window sill repair" },
      { src: "/work/gallery/window-sill/sill-02-after.webp", alt: "Kitchen window sill repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen window sill repair" },
      { src: "/work/gallery/window-sill/sill-03-after.webp", position: "50% 55%", alt: "Kitchen window sill repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen window sill repair" },
    ],
  },
  {
    slug: "kitchen-ceiling",
    category: "Residential work",
    title: "Kitchen ceiling drywall repair",
    summary: "Drywall ceiling repair and texture matching in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-03-after.webp", position: "50% 35%", alt: "Kitchen ceiling drywall repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen ceiling drywall repair" },
    beforeAfter: {
      before: { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-01-before.webp", position: "50% 35%", alt: "Kitchen ceiling drywall repair before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Kitchen ceiling drywall repair" },
      after: { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-03-after.webp", position: "50% 35%", alt: "Kitchen ceiling drywall repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen ceiling drywall repair" },
    },
    images: [
      { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-01-before.webp", position: "50% 35%", alt: "Kitchen ceiling drywall repair before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Kitchen ceiling drywall repair" },
      { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-02-after.webp", alt: "Kitchen ceiling drywall repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen ceiling drywall repair" },
      { src: "/work/gallery/kitchen-ceiling/kitchen-ceiling-03-after.webp", position: "50% 35%", alt: "Kitchen ceiling drywall repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Kitchen ceiling drywall repair" },
    ],
  },
  {
    slug: "deck-boards",
    category: "Residential work",
    title: "Deck board replacement",
    summary: "Deck repair and board replacement in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/deck-boards/deck-03-after.webp", position: "50% 50%", alt: "Deck board replacement after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Deck board replacement" },
    beforeAfter: {
      before: { src: "/work/gallery/deck-boards/deck-01-before.webp", position: "50% 50%", alt: "Deck board replacement before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Deck board replacement" },
      after: { src: "/work/gallery/deck-boards/deck-03-after.webp", position: "50% 50%", alt: "Deck board replacement after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Deck board replacement" },
    },
    images: [
      { src: "/work/gallery/deck-boards/deck-01-before.webp", position: "50% 50%", alt: "Deck board replacement before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Deck board replacement" },
      { src: "/work/gallery/deck-boards/deck-02-during.webp", alt: "Deck board replacement during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Deck board replacement" },
      { src: "/work/gallery/deck-boards/deck-03-after.webp", position: "50% 50%", alt: "Deck board replacement after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Deck board replacement" },
    ],
  },
  {
    slug: "drop-ceiling-rehab",
    category: "Residential work",
    title: "Drop ceiling and LED lighting rehab",
    summary: "Ceiling tile, lighting and door repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/drop-ceiling-rehab/drop-ceiling-02-after.webp", position: "50% 20%", alt: "Drop ceiling and LED lighting rehab after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Drop ceiling and LED lighting rehab" },
    beforeAfter: {
      before: { src: "/work/gallery/drop-ceiling-rehab/drop-ceiling-01-before.webp", position: "50% 25%", alt: "Drop ceiling and LED lighting rehab before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Drop ceiling and LED lighting rehab" },
      after: { src: "/work/gallery/drop-ceiling-rehab/drop-ceiling-02-after.webp", position: "50% 20%", alt: "Drop ceiling and LED lighting rehab after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Drop ceiling and LED lighting rehab" },
    },
    images: [
      { src: "/work/gallery/drop-ceiling-rehab/drop-ceiling-01-before.webp", position: "50% 25%", alt: "Drop ceiling and LED lighting rehab before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Drop ceiling and LED lighting rehab" },
      { src: "/work/gallery/drop-ceiling-rehab/drop-ceiling-02-after.webp", position: "50% 20%", alt: "Drop ceiling and LED lighting rehab after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Drop ceiling and LED lighting rehab" },
      { src: "/work/gallery/drop-ceiling-rehab/drop-ceiling-03-after.webp", alt: "Drop ceiling and LED lighting rehab after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Drop ceiling and LED lighting rehab" },
      { src: "/work/gallery/drop-ceiling-rehab/drop-ceiling-04-after.webp", alt: "Drop ceiling and LED lighting rehab after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Drop ceiling and LED lighting rehab" },
    ],
  },
  {
    slug: "sloped-bedroom-ceiling",
    category: "Residential work",
    title: "Sloped bedroom ceiling patch and paint",
    summary: "Drywall patching and interior painting in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/sloped-bedroom-ceiling/sloped-ceiling-03-after.webp", alt: "Sloped bedroom ceiling patch and paint after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Sloped bedroom ceiling patch and paint" },
    images: [
      { src: "/work/gallery/sloped-bedroom-ceiling/sloped-ceiling-01-during.webp", alt: "Sloped bedroom ceiling patch and paint during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Sloped bedroom ceiling patch and paint" },
      { src: "/work/gallery/sloped-bedroom-ceiling/sloped-ceiling-02-during.webp", alt: "Sloped bedroom ceiling patch and paint during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Sloped bedroom ceiling patch and paint" },
      { src: "/work/gallery/sloped-bedroom-ceiling/sloped-ceiling-03-after.webp", alt: "Sloped bedroom ceiling patch and paint after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Sloped bedroom ceiling patch and paint" },
    ],
  },
  {
    slug: "storm-doors",
    category: "Residential work",
    title: "Storm door installation",
    summary: "Storm door installation and door repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/storm-doors/storm-door-03-after.webp", alt: "Storm door installation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Storm door installation" },
    images: [
      { src: "/work/gallery/storm-doors/storm-door-01-after.webp", alt: "Storm door installation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Storm door installation" },
      { src: "/work/gallery/storm-doors/storm-door-02-after.webp", alt: "Storm door installation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Storm door installation" },
      { src: "/work/gallery/storm-doors/storm-door-03-after.webp", alt: "Storm door installation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Storm door installation" },
    ],
  },
  {
    slug: "garage-door-spring",
    category: "Residential work",
    title: "Garage door spring and opener",
    summary: "Garage door spring and opener repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/garage-door-spring/garage-03-after.webp", alt: "Garage door spring and opener after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Garage door spring and opener" },
    images: [
      { src: "/work/gallery/garage-door-spring/garage-01-during.webp", alt: "Garage door spring and opener during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Garage door spring and opener" },
      { src: "/work/gallery/garage-door-spring/garage-02-after.webp", alt: "Garage door spring and opener after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Garage door spring and opener" },
      { src: "/work/gallery/garage-door-spring/garage-03-after.webp", alt: "Garage door spring and opener after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Garage door spring and opener" },
    ],
  },
  {
    slug: "garbage-disposal",
    category: "Residential work",
    title: "Garbage disposal reconnect",
    summary: "Minor plumbing and garbage disposal repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/garbage-disposal/disposal-03-after.webp", position: "50% 50%", alt: "Garbage disposal reconnect after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Garbage disposal reconnect" },
    beforeAfter: {
      before: { src: "/work/gallery/garbage-disposal/disposal-01-before.webp", position: "50% 50%", alt: "Garbage disposal reconnect before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Garbage disposal reconnect" },
      after: { src: "/work/gallery/garbage-disposal/disposal-03-after.webp", position: "50% 50%", alt: "Garbage disposal reconnect after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Garbage disposal reconnect" },
    },
    images: [
      { src: "/work/gallery/garbage-disposal/disposal-01-before.webp", position: "50% 50%", alt: "Garbage disposal reconnect before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Garbage disposal reconnect" },
      { src: "/work/gallery/garbage-disposal/disposal-02-before.webp", alt: "Garbage disposal reconnect before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Garbage disposal reconnect" },
      { src: "/work/gallery/garbage-disposal/disposal-03-after.webp", position: "50% 50%", alt: "Garbage disposal reconnect after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Garbage disposal reconnect" },
    ],
  },
  {
    slug: "copper-to-pex",
    category: "Residential work",
    title: "Copper leak repair to PEX",
    summary: "Minor plumbing and leak repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/copper-to-pex/pex-02-after.webp", position: "50% 50%", alt: "Copper leak repair to PEX after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Copper leak repair to PEX" },
    beforeAfter: {
      before: { src: "/work/gallery/copper-to-pex/pex-01-before.webp", position: "50% 50%", alt: "Copper leak repair to PEX before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Copper leak repair to PEX" },
      after: { src: "/work/gallery/copper-to-pex/pex-02-after.webp", position: "50% 50%", alt: "Copper leak repair to PEX after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Copper leak repair to PEX" },
    },
    images: [
      { src: "/work/gallery/copper-to-pex/pex-01-before.webp", position: "50% 50%", alt: "Copper leak repair to PEX before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Copper leak repair to PEX" },
      { src: "/work/gallery/copper-to-pex/pex-02-after.webp", position: "50% 50%", alt: "Copper leak repair to PEX after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Copper leak repair to PEX" },
    ],
  },
  {
    slug: "siding-repair",
    category: "Residential work",
    title: "Siding repair and color match",
    summary: "Siding repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/siding-repair/siding-04-after-closeup.webp", position: "50% 0%", alt: "Siding repair and color match after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Siding repair and color match" },
    beforeAfter: {
      before: { src: "/work/gallery/siding-repair/siding-00-before.webp", position: "50% 0%", alt: "Siding repair and color match before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Siding repair and color match" },
      after: { src: "/work/gallery/siding-repair/siding-04-after-closeup.webp", position: "50% 0%", alt: "Siding repair and color match after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Siding repair and color match" },
    },
    images: [
      { src: "/work/gallery/siding-repair/siding-00-before.webp", position: "50% 0%", alt: "Siding repair and color match before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Siding repair and color match" },
      { src: "/work/gallery/siding-repair/siding-01-during.webp", alt: "Siding repair and color match during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Siding repair and color match" },
      { src: "/work/gallery/siding-repair/siding-02-after.webp", position: "50% 10%", alt: "Siding repair and color match after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Siding repair and color match" },
      { src: "/work/gallery/siding-repair/siding-04-after-closeup.webp", position: "50% 0%", alt: "Siding repair and color match after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Siding repair and color match" },
    ],
  },
  {
    slug: "fireplace-tv-stand",
    category: "Residential work",
    title: "Electric fireplace TV stand assembly",
    summary: "Furniture assembly in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/fireplace-tv-stand/fireplace-stand-01-after.webp", alt: "Electric fireplace TV stand assembly after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Electric fireplace TV stand assembly" },
    images: [
      { src: "/work/gallery/fireplace-tv-stand/fireplace-stand-01-after.webp", alt: "Electric fireplace TV stand assembly after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Electric fireplace TV stand assembly" },
    ],
  },
  {
    slug: "pvc-drain",
    category: "Residential work",
    title: "PVC drain under sink",
    summary: "Minor plumbing and drain repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/pvc-drain/pvc-drain-01-after.webp", alt: "PVC drain under sink after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: PVC drain under sink" },
    images: [
      { src: "/work/gallery/pvc-drain/pvc-drain-01-after.webp", alt: "PVC drain under sink after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: PVC drain under sink" },
    ],
  },
  {
    slug: "bar-louie-womens",
    category: "Commercial work",
    title: "Bar Louie women's restroom renovation",
    summary: "Commercial restroom repair at Bar Louie in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/bar-louie-womens/bar-louie-womens-04-after.webp", position: "50% 45%", alt: "Bar Louie women's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie women's restroom renovation" },
    beforeAfter: {
      before: { src: "/work/gallery/bar-louie-womens/bar-louie-womens-01-before.webp", position: "50% 40%", alt: "Bar Louie women's restroom renovation before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bar Louie women's restroom renovation" },
      after: { src: "/work/gallery/bar-louie-womens/bar-louie-womens-04-after.webp", position: "50% 45%", alt: "Bar Louie women's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie women's restroom renovation" },
    },
    images: [
      { src: "/work/gallery/bar-louie-womens/bar-louie-womens-01-before.webp", position: "50% 40%", alt: "Bar Louie women's restroom renovation before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bar Louie women's restroom renovation" },
      { src: "/work/gallery/bar-louie-womens/bar-louie-womens-02-during.webp", alt: "Bar Louie women's restroom renovation during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Bar Louie women's restroom renovation" },
      { src: "/work/gallery/bar-louie-womens/bar-louie-womens-03-after.webp", alt: "Bar Louie women's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie women's restroom renovation" },
      { src: "/work/gallery/bar-louie-womens/bar-louie-womens-04-after.webp", position: "50% 45%", alt: "Bar Louie women's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie women's restroom renovation" },
    ],
  },
  {
    slug: "bar-louie-mens",
    category: "Commercial work",
    title: "Bar Louie men's restroom renovation",
    summary: "Commercial restroom repair at Bar Louie in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/bar-louie-mens/bar-louie-mens-04-after.webp", position: "50% 55%", alt: "Bar Louie men's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie men's restroom renovation" },
    beforeAfter: {
      before: { src: "/work/gallery/bar-louie-mens/bar-louie-mens-01-before.webp", position: "50% 50%", alt: "Bar Louie men's restroom renovation before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bar Louie men's restroom renovation" },
      after: { src: "/work/gallery/bar-louie-mens/bar-louie-mens-04-after.webp", position: "50% 55%", alt: "Bar Louie men's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie men's restroom renovation" },
    },
    images: [
      { src: "/work/gallery/bar-louie-mens/bar-louie-mens-01-before.webp", position: "50% 50%", alt: "Bar Louie men's restroom renovation before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bar Louie men's restroom renovation" },
      { src: "/work/gallery/bar-louie-mens/bar-louie-mens-02-during.webp", alt: "Bar Louie men's restroom renovation during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Bar Louie men's restroom renovation" },
      { src: "/work/gallery/bar-louie-mens/bar-louie-mens-03-after.webp", alt: "Bar Louie men's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie men's restroom renovation" },
      { src: "/work/gallery/bar-louie-mens/bar-louie-mens-04-after.webp", position: "50% 55%", alt: "Bar Louie men's restroom renovation after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie men's restroom renovation" },
    ],
  },
  {
    slug: "bar-louie-dining",
    category: "Commercial work",
    title: "Bar Louie dining room repaint",
    summary: "Commercial painting at Bar Louie in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/bar-louie-dining/bar-louie-dining-04-after.webp", position: "50% 50%", alt: "Bar Louie dining room repaint after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie dining room repaint" },
    beforeAfter: {
      before: { src: "/work/gallery/bar-louie-dining/bar-louie-dining-01-before.webp", position: "50% 50%", alt: "Bar Louie dining room repaint before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bar Louie dining room repaint" },
      after: { src: "/work/gallery/bar-louie-dining/bar-louie-dining-04-after.webp", position: "50% 50%", alt: "Bar Louie dining room repaint after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie dining room repaint" },
    },
    images: [
      { src: "/work/gallery/bar-louie-dining/bar-louie-dining-01-before.webp", position: "50% 50%", alt: "Bar Louie dining room repaint before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Bar Louie dining room repaint" },
      { src: "/work/gallery/bar-louie-dining/bar-louie-dining-02-during.webp", alt: "Bar Louie dining room repaint during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Bar Louie dining room repaint" },
      { src: "/work/gallery/bar-louie-dining/bar-louie-dining-03-after.webp", alt: "Bar Louie dining room repaint after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie dining room repaint" },
      { src: "/work/gallery/bar-louie-dining/bar-louie-dining-04-after.webp", position: "50% 50%", alt: "Bar Louie dining room repaint after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Bar Louie dining room repaint" },
    ],
  },
  {
    slug: "retail-entry-door",
    category: "Commercial work",
    title: "Retail entry door weatherstripping",
    summary: "Commercial door repair and weatherstripping in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/retail-entry-door/retail-entry-door-04-after.webp", position: "50% 40%", alt: "Retail entry door weatherstripping after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail entry door weatherstripping" },
    beforeAfter: {
      before: { src: "/work/gallery/retail-entry-door/retail-entry-door-01-before.webp", position: "50% 50%", alt: "Retail entry door weatherstripping before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Retail entry door weatherstripping" },
      after: { src: "/work/gallery/retail-entry-door/retail-entry-door-04-after.webp", position: "50% 40%", alt: "Retail entry door weatherstripping after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail entry door weatherstripping" },
    },
    images: [
      { src: "/work/gallery/retail-entry-door/retail-entry-door-01-before.webp", position: "50% 50%", alt: "Retail entry door weatherstripping before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Retail entry door weatherstripping" },
      { src: "/work/gallery/retail-entry-door/retail-entry-door-02-during.webp", alt: "Retail entry door weatherstripping during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Retail entry door weatherstripping" },
      { src: "/work/gallery/retail-entry-door/retail-entry-door-03-after.webp", alt: "Retail entry door weatherstripping after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail entry door weatherstripping" },
      { src: "/work/gallery/retail-entry-door/retail-entry-door-04-after.webp", position: "50% 40%", alt: "Retail entry door weatherstripping after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail entry door weatherstripping" },
    ],
  },
  {
    slug: "commercial-metal-door",
    category: "Commercial work",
    title: "Commercial metal door weather seal",
    summary: "Commercial door repair and weather seal in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/commercial-metal-door/commercial-metal-door-03-after.webp", position: "50% 50%", alt: "Commercial metal door weather seal after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Commercial metal door weather seal" },
    beforeAfter: {
      before: { src: "/work/gallery/commercial-metal-door/commercial-metal-door-01-before.webp", position: "50% 30%", alt: "Commercial metal door weather seal before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Commercial metal door weather seal" },
      after: { src: "/work/gallery/commercial-metal-door/commercial-metal-door-03-after.webp", position: "50% 50%", alt: "Commercial metal door weather seal after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Commercial metal door weather seal" },
    },
    images: [
      { src: "/work/gallery/commercial-metal-door/commercial-metal-door-01-before.webp", position: "50% 30%", alt: "Commercial metal door weather seal before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Commercial metal door weather seal" },
      { src: "/work/gallery/commercial-metal-door/commercial-metal-door-02-during.webp", alt: "Commercial metal door weather seal during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Commercial metal door weather seal" },
      { src: "/work/gallery/commercial-metal-door/commercial-metal-door-03-after.webp", position: "50% 50%", alt: "Commercial metal door weather seal after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Commercial metal door weather seal" },
      { src: "/work/gallery/commercial-metal-door/commercial-metal-door-04-after.webp", alt: "Commercial metal door weather seal after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Commercial metal door weather seal" },
    ],
  },
  {
    slug: "ceiling-leak-pvc-stack",
    category: "Commercial work",
    title: "Ceiling leak opened up, PVC stack exposed",
    summary: "Commercial leak tracing and ceiling repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/ceiling-leak-pvc-stack/ceiling-leak-pvc-stack-03-during.webp", alt: "Ceiling leak opened up, PVC stack exposed during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Ceiling leak opened up, PVC stack exposed" },
    images: [
      { src: "/work/gallery/ceiling-leak-pvc-stack/ceiling-leak-pvc-stack-01-before.webp", alt: "Ceiling leak opened up, PVC stack exposed before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Ceiling leak opened up, PVC stack exposed" },
      { src: "/work/gallery/ceiling-leak-pvc-stack/ceiling-leak-pvc-stack-02-during.webp", alt: "Ceiling leak opened up, PVC stack exposed during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Ceiling leak opened up, PVC stack exposed" },
      { src: "/work/gallery/ceiling-leak-pvc-stack/ceiling-leak-pvc-stack-03-during.webp", alt: "Ceiling leak opened up, PVC stack exposed during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Ceiling leak opened up, PVC stack exposed" },
    ],
  },
  {
    slug: "retail-drywall",
    category: "Commercial work",
    title: "Retail drywall knee wall repair",
    summary: "Commercial drywall repair and painting in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/retail-drywall/retail-drywall-03-after.webp", alt: "Retail drywall knee wall repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail drywall knee wall repair" },
    images: [
      { src: "/work/gallery/retail-drywall/retail-drywall-01-during.webp", alt: "Retail drywall knee wall repair during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Retail drywall knee wall repair" },
      { src: "/work/gallery/retail-drywall/retail-drywall-02-after.webp", alt: "Retail drywall knee wall repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail drywall knee wall repair" },
      { src: "/work/gallery/retail-drywall/retail-drywall-03-after.webp", alt: "Retail drywall knee wall repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail drywall knee wall repair" },
    ],
  },
  {
    slug: "retail-door-latch",
    category: "Commercial work",
    title: "Retail interior door latch repair",
    summary: "Commercial door latch repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/retail-door-latch/retail-door-latch-03-after.webp", position: "60% 50%", alt: "Retail interior door latch repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail interior door latch repair" },
    beforeAfter: {
      before: { src: "/work/gallery/retail-door-latch/retail-door-latch-01-before.webp", position: "50% 50%", alt: "Retail interior door latch repair before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Retail interior door latch repair" },
      after: { src: "/work/gallery/retail-door-latch/retail-door-latch-03-after.webp", position: "60% 50%", alt: "Retail interior door latch repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail interior door latch repair" },
    },
    images: [
      { src: "/work/gallery/retail-door-latch/retail-door-latch-01-before.webp", position: "50% 50%", alt: "Retail interior door latch repair before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Retail interior door latch repair" },
      { src: "/work/gallery/retail-door-latch/retail-door-latch-02-during.webp", alt: "Retail interior door latch repair during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Retail interior door latch repair" },
      { src: "/work/gallery/retail-door-latch/retail-door-latch-03-after.webp", position: "60% 50%", alt: "Retail interior door latch repair after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail interior door latch repair" },
    ],
  },
  {
    slug: "fluorescent-lighting",
    category: "Commercial work",
    title: "Office fluorescent lighting",
    summary: "Commercial lighting repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/fluorescent-lighting/fluorescent-lighting-03-after.webp", position: "50% 50%", alt: "Office fluorescent lighting after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Office fluorescent lighting" },
    beforeAfter: {
      before: { src: "/work/gallery/fluorescent-lighting/fluorescent-lighting-01-before.webp", position: "50% 50%", alt: "Office fluorescent lighting before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Office fluorescent lighting" },
      after: { src: "/work/gallery/fluorescent-lighting/fluorescent-lighting-03-after.webp", position: "50% 50%", alt: "Office fluorescent lighting after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Office fluorescent lighting" },
    },
    images: [
      { src: "/work/gallery/fluorescent-lighting/fluorescent-lighting-01-before.webp", position: "50% 50%", alt: "Office fluorescent lighting before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Office fluorescent lighting" },
      { src: "/work/gallery/fluorescent-lighting/fluorescent-lighting-02-during.webp", alt: "Office fluorescent lighting during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Office fluorescent lighting" },
      { src: "/work/gallery/fluorescent-lighting/fluorescent-lighting-03-after.webp", position: "50% 50%", alt: "Office fluorescent lighting after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Office fluorescent lighting" },
    ],
  },
  {
    slug: "door-chime",
    category: "Commercial work",
    title: "Retail door chime and transformer",
    summary: "Commercial door chime repair in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/door-chime/door-chime-03-after.webp", position: "50% 20%", alt: "Retail door chime and transformer after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail door chime and transformer" },
    beforeAfter: {
      before: { src: "/work/gallery/door-chime/door-chime-01-before.webp", position: "50% 50%", alt: "Retail door chime and transformer before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Retail door chime and transformer" },
      after: { src: "/work/gallery/door-chime/door-chime-03-after.webp", position: "50% 20%", alt: "Retail door chime and transformer after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail door chime and transformer" },
    },
    images: [
      { src: "/work/gallery/door-chime/door-chime-01-before.webp", position: "50% 50%", alt: "Retail door chime and transformer before by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Before: Retail door chime and transformer" },
      { src: "/work/gallery/door-chime/door-chime-02-during.webp", alt: "Retail door chime and transformer during by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "In progress: Retail door chime and transformer" },
      { src: "/work/gallery/door-chime/door-chime-03-after.webp", position: "50% 20%", alt: "Retail door chime and transformer after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Retail door chime and transformer" },
    ],
  },
  {
    slug: "commercial-maintenance",
    category: "Commercial work",
    title: "Commercial property maintenance and weekly building walks",
    summary: "Commercial property maintenance and weekly building walks in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/commercial-maintenance/commercial-maintenance-05-maintained.webp", alt: "Commercial property maintenance and weekly building walks maintained by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Maintained space: Commercial property maintenance and weekly building walks" },
    images: [
      { src: "/work/gallery/commercial-maintenance/commercial-maintenance-01-maintained.webp", alt: "Commercial property maintenance and weekly building walks maintained by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Maintained space: Commercial property maintenance and weekly building walks" },
      { src: "/work/gallery/commercial-maintenance/commercial-maintenance-02-maintained.webp", alt: "Commercial property maintenance and weekly building walks maintained by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Maintained space: Commercial property maintenance and weekly building walks" },
      { src: "/work/gallery/commercial-maintenance/commercial-maintenance-03-maintained.webp", alt: "Commercial property maintenance and weekly building walks maintained by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Maintained space: Commercial property maintenance and weekly building walks" },
      { src: "/work/gallery/commercial-maintenance/commercial-maintenance-04-mechanical-check.webp", alt: "Commercial property maintenance and weekly building walks mechanical-check by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Mechanical check: Commercial property maintenance and weekly building walks" },
      { src: "/work/gallery/commercial-maintenance/commercial-maintenance-05-maintained.webp", alt: "Commercial property maintenance and weekly building walks maintained by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "Maintained space: Commercial property maintenance and weekly building walks" },
    ],
  },
  {
    slug: "exterior-floodlight",
    category: "Commercial work",
    title: "Commercial exterior floodlight",
    summary: "Commercial exterior lighting in Mishawaka, South Bend, Granger, Elkhart, La Porte and Michiana.",
    cover: { src: "/work/gallery/exterior-floodlight/exterior-floodlight-01-after.webp", alt: "Commercial exterior floodlight after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Commercial exterior floodlight" },
    images: [
      { src: "/work/gallery/exterior-floodlight/exterior-floodlight-01-after.webp", alt: "Commercial exterior floodlight after by Rabbit's Foot Handyman Services in Michiana, Indiana", caption: "After: Commercial exterior floodlight" },
    ],
  },
];
