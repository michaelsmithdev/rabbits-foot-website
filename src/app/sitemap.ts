import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.callrabbitsfoot.com";
  const paths = [
    "",
    "/services",
    "/work",
    "/about",
    "/contact",
    "/handyman-south-bend",
    "/handyman-granger",
    "/handyman-elkhart",
    "/handyman-la-porte",
    "/drywall-repair",
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
