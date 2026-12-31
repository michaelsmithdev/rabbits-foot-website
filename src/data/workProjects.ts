export type WorkImage = {
  src: string;
  alt: string;
  caption: string;
  // CSS object-position focal point so portrait photos crop on the subject
  // (e.g. "50% 0%" keeps a gable/ceiling at the top of the frame).
  position?: string;
};

export type WorkVideo = {
  src: string;
  poster: string;
  title: string;
  description: string;
};

export type WorkProject = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  cover: WorkImage;
  images: WorkImage[];
  beforeAfter?: { before: WorkImage; after: WorkImage };
  video?: WorkVideo;
};

const windowRepairImages: WorkImage[] = [
  {
    src: "/work/window-repair-before.webp",
    alt: "Damaged window sill and peeling finish before repair",
    caption: "Before: damaged sill and surrounding finish",
  },
  {
    src: "/work/window-repair-after-wide.webp",
    alt: "Repaired window sill and wall with a clean finished surface",
    caption: "After: repaired and refreshed window area",
  },
  {
    src: "/work/window-repair-after-detail.webp",
    alt: "Close view of the smooth finished window sill",
    caption: "Finished sill detail",
  },
];

const backsplashImages: WorkImage[] = [
  {
    src: "/work/backsplash-in-progress.webp",
    alt: "Gray subway tile backsplash being installed between dark kitchen cabinets",
    caption: "Subway tile installation in progress",
  },
  {
    src: "/work/backsplash-range-hood-install.webp",
    alt: "Craftsperson installing gray backsplash tile around a stainless range hood",
    caption: "Range hood and backsplash detail work",
  },
  {
    src: "/work/range-hood-detail.webp",
    alt: "Installed stainless steel range hood with working lights",
    caption: "Installed range hood detail",
  },
];

const sumpPumpImages: WorkImage[] = [
  {
    src: "/work/sump-old-pump.webp",
    alt: "Existing corroded sump pump before replacement",
    caption: "Existing sump pump before replacement",
  },
  {
    src: "/work/sump-new-pump-box.webp",
    alt: "New replacement sump pump in its box",
    caption: "Replacement pump selected for the job",
  },
  {
    src: "/work/sump-install-01.webp",
    alt: "Replacement sump pump positioned inside the basin",
    caption: "Pump positioning and connection detail",
  },
  {
    src: "/work/sump-install-02.webp",
    alt: "Sump pump and discharge pipe inside the basin",
    caption: "Discharge connection detail",
  },
  {
    src: "/work/sump-install-03.webp",
    alt: "Sump basin access area during replacement work",
    caption: "Basin access during installation",
  },
  {
    src: "/work/sump-install-04.webp",
    alt: "Wide view of the new sump pump installation inside the basin",
    caption: "Installed pump and float assembly",
  },
  {
    src: "/work/sump-install-05.webp",
    alt: "Sump pump specifications displayed at the store",
    caption: "Equipment specifications verified before installation",
  },
  {
    src: "/work/sump-install-06.webp",
    alt: "Sump pump operating inside the basin during testing",
    caption: "Operational testing in the basin",
  },
  {
    src: "/work/sump-install-07.webp",
    alt: "Close view of sump pump, float switch, and discharge pipe",
    caption: "Float switch and pump detail",
  },
  {
    src: "/work/sump-install-08.webp",
    alt: "Vertical view of the completed sump pump installation",
    caption: "Completed installation from above",
  },
  {
    src: "/work/sump-install-09.webp",
    alt: "Sump basin and piping detail during cleanup",
    caption: "Final connection check",
  },
  {
    src: "/work/sump-install-10.webp",
    alt: "Wide view into the sump basin after pump installation",
    caption: "Installed equipment inside the basin",
  },
  {
    src: "/work/sump-install-11.webp",
    alt: "Finished sump pump, pipe, and float switch arrangement",
    caption: "Final pump and float arrangement",
  },
];

const stormDoorImages: WorkImage[] = [
  {
    src: "/work/storm-door-entry-detail.webp",
    alt: "Entry opening and trim prepared for a storm door",
    caption: "Entry opening and frame detail",
  },
  {
    src: "/work/storm-door-black-closed.webp",
    alt: "Installed black storm door viewed from inside a garage",
    caption: "Black storm door installed and aligned",
  },
  {
    src: "/work/storm-door-black-open.webp",
    alt: "Installed black storm door open to show its swing and frame",
    caption: "Hinge, swing, and frame check",
  },
  {
    src: "/work/storm-door-white-wide.webp",
    alt: "Completed white storm door installation viewed from outside",
    caption: "Completed white storm door installation",
  },
  {
    src: "/work/storm-door-white-finished.webp",
    alt: "Close view of the finished white storm door and handle",
    caption: "Finished door and handle detail",
  },
  {
    src: "/work/storm-door-closer-detail.webp",
    alt: "Storm door closer hardware secured to the entry frame",
    caption: "Closer hardware and adjustment detail",
  },
];

export const workProjects: WorkProject[] = [
  {
    slug: "window-repair",
    category: "Repair & finishing",
    title: "Window Sill Repair",
    summary:
      "A damaged window area repaired and refreshed with careful surface preparation and a clean finish.",
    cover: windowRepairImages[1],
    images: windowRepairImages,
  },
  {
    slug: "backsplash-range-hood",
    category: "Kitchen installation",
    title: "Backsplash & Range Hood",
    summary:
      "Subway tile layout, careful cuts, and stainless range-hood installation documented from progress to detail work.",
    cover: backsplashImages[1],
    images: backsplashImages,
  },
  {
    slug: "sump-pump-replacement",
    category: "Home maintenance",
    title: "Sump Pump Replacement",
    summary:
      "Existing-equipment assessment, replacement selection, installation details, and in-basin operational testing.",
    cover: sumpPumpImages[5],
    images: sumpPumpImages,
  },
  {
    slug: "storm-door-installations",
    category: "Door installation",
    title: "Storm Door Installations",
    summary:
      "Frame preparation, closer hardware, alignment, and completed black and white storm-door installations.",
    cover: stormDoorImages[3],
    images: stormDoorImages,
    video: {
      src: "/work/storm-door-walkthrough.mp4",
      poster: "/work/storm-door-video-poster.webp",
      title: "Storm door walkthrough",
      description:
        "A short walkthrough showing the finished doorway and outdoor access.",
    },
  },
];

export const featuredWork = [
  {
    ...workProjects[0].cover,
    projectTitle: workProjects[0].title,
    projectCategory: workProjects[0].category,
    href: "/work#window-repair",
  },
  {
    ...workProjects[1].cover,
    projectTitle: workProjects[1].title,
    projectCategory: workProjects[1].category,
    href: "/work#backsplash-range-hood",
  },
  {
    ...workProjects[3].cover,
    projectTitle: workProjects[3].title,
    projectCategory: workProjects[3].category,
    href: "/work#storm-door-installations",
  },
  {
    ...stormDoorImages[1],
    projectTitle: "Black Storm Door",
    projectCategory: "Door installation",
    href: "/work#storm-door-installations",
  },
  {
    ...workProjects[2].cover,
    projectTitle: workProjects[2].title,
    projectCategory: workProjects[2].category,
    href: "/work#sump-pump-replacement",
  },
];
