const MOTTO_PARTS = ["Small Fixes.", "Big Difference."] as const;

export const BUSINESS = {
  name: "Rabbit's Foot Handyman Services",
  motto: {
    lead: MOTTO_PARTS[0],
    accent: MOTTO_PARTS[1],
    full: MOTTO_PARTS.join(" "),
  },
  insuredLabel: "Fully Insured",
  websiteUrl: "https://www.callrabbitsfoot.com",
  email: "estimates@callrabbitsfoot.com",
  phone: {
    display: "(574) 334-8410",
    digits: "5743348410",
    tel: "tel:5743348410",
    sms: "sms:5743348410",
    international: "+1-574-334-8410",
  },
  googleReviewUrl: "https://g.page/r/CUF3RlgX_N3XEBM/review",
} as const;
